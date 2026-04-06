function ToastStack({ toasts, onDismiss }) {
  return (
    <div className="surv-toast-stack" aria-live="polite" aria-label="Notifications">
      {toasts.map((toast) => (
        <div key={toast.id} className={`surv-toast surv-toast--${toast.type}`}>
          <p>{toast.message}</p>
          <button type="button" onClick={() => onDismiss(toast.id)} aria-label="Dismiss notification">
            x
          </button>
        </div>
      ))}
    </div>
  )
}

export default ToastStack
