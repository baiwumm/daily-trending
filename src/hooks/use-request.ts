/*
 * @Author: 白雾茫茫丶<baiwumm.com>
 * @Date: 2026-08-07 17:43:06
 * @LastEditors: 白雾茫茫丶<baiwumm.com>
 * @LastEditTime: 2026-08-07 17:43:06
 * @Description: useRequest 请求 hook，等价替换 ahooks useRequest（manual / debounceWait / retryCount）
 */
import { useCallback, useEffect, useRef, useState } from 'react'

export interface UseRequestOptions {
  /** 是否手动触发（true 时不自动请求，仅通过 run() 触发） */
  manual?: boolean
  /** run 调用防抖毫秒数，重试不受防抖影响 */
  debounceWait?: number
  /** 请求失败后自动重试次数（总尝试次数 = retryCount + 1） */
  retryCount?: number
}

/**
 * 不可重试的错误：命中后立即放弃自动重试（如 429 限流——重试只会持续撞墙，
 * 把请求量放大数倍并拖长限流窗口内的恢复时间），由 service 抛出、useRequest 识别
 */
export class FatalRequestError extends Error {}

/**
 * 请求 hook，行为对齐 ahooks useRequest：
 * - manual: true 时不自动请求，仅通过 run() 触发
 * - debounceWait: 对 run() 调用做防抖
 * - retryCount: 请求失败后自动重试次数
 */
export function useRequest<TData>(service: () => Promise<TData>, options: UseRequestOptions = {}) {
  const { manual = false, debounceWait = 0, retryCount = 0 } = options
  const [data, setData] = useState<TData>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<unknown>(undefined)
  const serviceRef = useRef(service)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const requestIdRef = useRef(0)

  // 始终引用最新的 service（避免闭包捕获过期值）。渲染期直接写 ref 违反
  // react-hooks/refs-access-during-render，改为 effect 同步；effect 按声明顺序执行，
  // 本 effect 先于下方自动请求 effect，run() 触发时 serviceRef 必已就绪
  useEffect(() => {
    serviceRef.current = service
  })

  const doRequest = useCallback(async () => {
    const requestId = ++requestIdRef.current

    setLoading(true)
    // 新请求开始时清除上一次的错误状态
    setError(undefined)
    try {
      let lastError: unknown

      // 失败后自动重试 retryCount 次（总尝试次数 = retryCount + 1）
      for (let attempt = 0; attempt <= retryCount; attempt++) {
        // 已被更新的请求取代时立即放弃，不再继续重试打上游（重试放大）
        if (requestId !== requestIdRef.current) {
          return undefined
        }

        try {
          const result = await serviceRef.current()

          // 只认最后一次请求的结果（防止旧请求覆盖新结果）
          if (requestId === requestIdRef.current) {
            setData(result)
          }

          return result
        } catch (catchError) {
          lastError = catchError
          // 不可重试错误（如 429 限流）：放弃剩余重试，且不做退避等待
          if (catchError instanceof FatalRequestError) {
            break
          }
          // 指数退避：500ms → 1s → 2s，避免连续快速重试加重源站负担
          if (attempt < retryCount) {
            await new Promise((resolve) => setTimeout(resolve, 500 * 2 ** attempt))
          }
        }
      }
      // 全部重试失败后记录错误
      if (requestId === requestIdRef.current) {
        setError(lastError)
      }
      throw lastError
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false)
      }
    }
  }, [retryCount])

  // 实际发起请求。异步函数的同步前缀含 doRequest 内的 setLoading/setError，
  // 因此调用点需避开 effect 的同步执行期（见 scheduleAuto）
  const fire = useCallback(() => {
    // 吞掉错误，避免 unhandled rejection（ahooks 的 run 同样静默吞错）
    void doRequest().catch(() => {})
  }, [doRequest])

  const run = useCallback(
    (..._args: unknown[]) => {
      if (debounceWait > 0) {
        // 防抖等待期间立即给出 loading 反馈，避免点击后"无响应"的错觉。
        // 仅事件路径（run）做此同步反馈——effect 内同步 setState 会触发级联渲染
        // （react-hooks/set-state-in-effect），自动模式由 doRequest 自身置位 loading
        setLoading(true)
        clearTimeout(timerRef.current)
        timerRef.current = setTimeout(fire, debounceWait)

        return
      }
      fire()
    },
    [debounceWait, fire],
  )

  // 自动请求的防抖调度：与 run 共用防抖窗口与取消语义，且统一走 setTimeout——
  // 即便 debounceWait 为 0 也推迟一个宏任务，把 doRequest 前缀的 setLoading/setError
  // 一并移出 effect 的同步执行期（react-hooks/set-state-in-effect）
  const scheduleAuto = useCallback(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(fire, debounceWait)
  }, [debounceWait, fire])

  // 组件卸载时清理防抖定时器
  useEffect(() => {
    return () => clearTimeout(timerRef.current)
  }, [])

  // manual: true 时不自动请求
  useEffect(() => {
    if (manual) {
      return
    }
    scheduleAuto()
  }, [manual, scheduleAuto])

  return { data, loading, error, run }
}

export default useRequest
