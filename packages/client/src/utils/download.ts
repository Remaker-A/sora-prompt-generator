/**
 * 下载工具函数
 */

/**
 * 下载文本文件
 */
export const downloadTextFile = (content: string, filename: string = 'prompt.txt') => {
  try {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error('下载失败:', error);
    return false;
  }
};

/**
 * 下载 JSON 文件
 */
export const downloadJSON = (data: any, filename: string = 'data.json') => {
  try {
    const content = JSON.stringify(data, null, 2);
    const blob = new Blob([content], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  } catch (error) {
    console.error('下载失败:', error);
    return false;
  }
};
