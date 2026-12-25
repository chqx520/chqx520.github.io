const root=document.documentElement, modal=document.querySelector('dialog'), input=modal.querySelector('input'), results=document.querySelector('#results')
document.querySelector('#theme').onclick=()=>localStorage.mode=root.dataset.mode=root.dataset.mode==='dark'?'light':'dark'
let posts
function search(){
  if(!posts)return
  const words=input.value.trim().toLowerCase().split(/\s+/)
  results.replaceChildren()
  for(const post of posts){
    const text=(post.title+' '+post.text).toLowerCase()
    if(!words.every(w=>text.includes(w)))continue
    const link=document.createElement('a')
    link.href=post.url
    link.textContent=post.title
    results.append(link)
  }
  if(!results.childElementCount)results.textContent='没有匹配的文章'
}
input.oninput=search
document.querySelector('#find').onclick=async()=>{
  modal.showModal()
  input.select()
  try{
    posts??=await (await fetch('/index.json')).json()
    search()
  }catch{results.textContent='索引加载失败，请关闭后重试'}
}
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!modal.open){e.preventDefault();document.querySelector('#find').click()}
})
