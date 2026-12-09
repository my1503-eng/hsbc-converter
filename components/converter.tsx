'use client';
import { useState, useRef } from 'react';

export default function Converter() {
  const [status, setStatus] = useState<'idle' | 'uploading' | 'converting' | 'success' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      setStatus('error'); setErrorMessage('请上传 PDF 格式的文件'); return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setStatus('error'); setErrorMessage('文件大小不能超过 50MB'); return;
    }

    try {
      setStatus('uploading'); setProgress(0);
      const presignRes = await fetch('/api/upload/presign', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: file.name, fileType: file.type })
      });
      if (!presignRes.ok) throw new Error('获取上传地址失败');
      const { uploadUrl, fileKey } = await presignRes.json();

      await new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('PUT', uploadUrl);
        xhr.setRequestHeader('Content-Type', 'application/pdf');
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) setProgress(Math.round((event.loaded / event.total) * 100));
        };
        xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve(true) : reject(new Error('上传失败'));
        xhr.onerror = () => reject(new Error('网络中断'));
        xhr.send(file);
      });

      setStatus('converting');
      const convertRes = await fetch('/api/convert', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileKey })
      });
      if (!convertRes.ok) throw new Error('触发任务失败');
      const { jobId } = await convertRes.json();

      const interval = setInterval(async () => {
        const res = await fetch(`/api/jobs/${jobId}`);
        const data = await res.json();
        if (data.status === 'DONE') {
          clearInterval(interval); setStatus('success'); setDownloadUrl(data.downloadUrl);
        } else if (data.status === 'FAILED') {
          clearInterval(interval); setStatus('error'); setErrorMessage(data.error || '解析失败');
        }
      }, 3000);
    } catch (err: any) {
      setStatus('error'); setErrorMessage(err.message || '发生未知错误');
    }
  };

  return (
    <div className="w-full">
      {status === 'idle' && (
        <div className="p-2 border rounded-xl cursor-pointer hover:border-gray-400 border-gray-200" onClick={() => fileInputRef.current?.click()}>
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-base font-medium">点击选择文件上传</p>
            <p className="mt-1.5 text-sm text-gray-400">汇丰银行（香港）结单 · 单个文件最大 50 MB</p>
            <input type="file" accept=".pdf" className="hidden" ref={fileInputRef} onChange={handleFileSelect} />
          </div>
        </div>
      )}
      {status === 'uploading' && (
        <div className="p-8 border rounded-xl text-center">
          <p className="mb-4 text-sm font-medium">正在安全上传... {progress}%</p>
          <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-red-600 transition-all" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}
      {status === 'converting' && (
        <div className="p-8 border rounded-xl text-center">
          <p className="text-sm font-medium">AI 正在解析您的银行流水...</p>
          <p className="mt-2 text-xs text-gray-400">这可能需要几十秒，请勿关闭页面</p>
        </div>
      )}
      {status === 'success' && (
        <div className="p-8 border rounded-xl text-center">
          <p className="mb-4 text-sm font-medium text-green-600">转换成功！</p>
          <a href={downloadUrl} target="_blank" rel="noreferrer" className="inline-block bg-red-600 text-white px-6 py-2 rounded-lg">下载 Excel</a>
          <button onClick={() => setStatus('idle')} className="mt-4 block w-full text-xs text-gray-400">转换另一个</button>
        </div>
      )}
      {status === 'error' && (
        <div className="p-8 border rounded-xl text-center">
          <p className="text-red-500 mb-2">{errorMessage}</p>
          <button onClick={() => setStatus('idle')} className="border px-6 py-2 rounded-lg">重试</button>
        </div>
      )}
    </div>
  );
}
