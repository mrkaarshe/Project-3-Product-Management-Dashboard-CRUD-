export const useToast = () => {
  const visible = useState('t-visible', () => false)
  const message = useState('t-message', () => '')
  const type = useState('t-type', () => 'success')

  const showToast = (msg: string, t: 'success' | 'error' = 'success') => {
    message.value = msg
    type.value = t
    visible.value = true
    setTimeout(() => visible.value = false, 3000)
  }

  return { visible, message, type, showToast }
}