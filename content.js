// 当DOM加载完成后执行脚本
document.addEventListener('DOMContentLoaded', function() {
  // 为body元素设置默认的data-mode属性
  document.body.setAttribute('data-mode', 'day');
  console.log('禾木书屋阅读助手：已设置默认模式为日间模式');
  
  // 查找id为"left"的元素
  const leftElement = document.getElementById('left');
  
  // 如果找到了该元素，则将其display设置为none
  if (leftElement) {
    leftElement.style.display = 'none';
    console.log('禾木书屋阅读助手：已隐藏左侧栏');
  }
  
  // 查找id为"cbox"的元素并设置背景色
  const cboxElement = document.getElementById('cbox');
  if (cboxElement) {
    cboxElement.style.setProperty('background-color', '#faf7ed', 'important');
    console.log('禾木书屋阅读助手：已设置cbox背景色');
  }
  
  // 查找id为"content"的元素并设置背景色和字体大小
  const contentElement = document.getElementById('content');
  if (contentElement) {
    contentElement.style.setProperty('background-color', '#faf7ed', 'important');
    contentElement.style.fontSize = '22px';
    console.log('禾木书屋阅读助手：已设置content背景色和字体大小');
  }
});

// 为了处理可能的动态加载情况，也添加MutationObserver监听
const observer = new MutationObserver(function(mutations) {
  // 确保body始终有data-mode属性且值为"day"
  if (!document.body.hasAttribute('data-mode') || document.body.getAttribute('data-mode') !== 'day') {
    document.body.setAttribute('data-mode', 'day');
    console.log('禾木书屋阅读助手：重新设置默认模式为日间模式');
  }
  
  const leftElement = document.getElementById('left');
  if (leftElement && leftElement.style.display !== 'none') {
    leftElement.style.display = 'none';
    console.log('禾木书屋阅读助手：已隐藏动态加载的左侧栏');
  }
  
  // 检查并设置cbox元素的背景色
  const cboxElement = document.getElementById('cbox');
  if (cboxElement && cboxElement.style.getPropertyValue('background-color') !== 'rgb(250, 247, 237)') {
    cboxElement.style.setProperty('background-color', '#faf7ed', 'important');
    console.log('禾木书屋阅读助手：已重新设置cbox背景色');
  }
  
  // 检查并设置content元素的背景色和字体大小
  const contentElement = document.getElementById('content');
  if (contentElement) {
    if (contentElement.style.getPropertyValue('background-color') !== 'rgb(250, 247, 237)') {
      contentElement.style.setProperty('background-color', '#faf7ed', 'important');
      console.log('禾木书屋阅读助手：已重新设置content背景色');
    }
    if (contentElement.style.fontSize !== '22px') {
      contentElement.style.fontSize = '22px';
      console.log('禾木书屋阅读助手：已重新设置content字体大小');
    }
  }
});

// 开始观察document的变化
observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});