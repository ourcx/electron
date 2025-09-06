import './index.css'

let read = document.getElementById('read')
const holder = document.getElementById('holder')

holder.addEventListener('drop', function (e) {
  e.preventDefault()
  e.stopPropagation()
  
  for (const file of e.dataTransfer.files) {
    // 使用 FileReader 读取文件内容
    const reader = new FileReader()
    reader.onload = function(event) {
      const data = event.target.result
      
      let newDiv = document.createElement('div')
      newDiv.className = 'file'
      newDiv.innerHTML = `<h3>${file.name}</h3>
            <pre>${data}</pre>`
      read.appendChild(newDiv)
    }
    reader.onerror = function(error) {
      console.error('读取文件失败:', error)
      
      let errorDiv = document.createElement('div')
      errorDiv.className = 'file-error'
      errorDiv.innerHTML = `<h3>${file.name} - 读取失败</h3>
            <p>错误: ${error}</p>`
      read.appendChild(errorDiv)
    }
    reader.readAsText(file)
  }
})

holder.addEventListener('dragover', function (e) {
  e.preventDefault()
  e.stopPropagation()
})
