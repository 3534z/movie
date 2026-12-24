export default function truncateText(text: string, maxLength: number) {
  if (text.length <= maxLength) {
    return text
  } else {
    const newText = text.slice(0, maxLength)
    const indexOf = newText.lastIndexOf(' ')

    if (text[maxLength] === ' ') {
      return newText + '...'
    }
    if (indexOf === -1) {
      return '...'
    }

    return text.slice(0, indexOf) + '...'
  }
}

console.log(truncateText('Hello world', 20))
