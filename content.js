// 当DOM加载完成后执行脚本
document.addEventListener('DOMContentLoaded', function() {
  // 查找id为"left"的元素
  const leftElement = document.getElementById('left');
  
  // 如果找到了该元素，则将其display设置为none
  if (leftElement) {
    leftElement.style.display = 'none';
    console.log('禾木书屋阅读助手：已隐藏左侧栏');
  }
});

// 为了处理可能的动态加载情况，也添加MutationObserver监听
const observer = new MutationObserver(function(mutations) {
  const leftElement = document.getElementById('left');
  if (leftElement && leftElement.style.display !== 'none') {
    leftElement.style.display = 'none';
    console.log('禾木书屋阅读助手：已隐藏动态加载的左侧栏');
  }
});

// 开始观察document的变化
observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});