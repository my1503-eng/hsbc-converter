'use client';

import { useState } from 'react';

export default function Home() {
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');
  const [progress, setProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      setStatus('error'); setErrorMessage('请上传 PDF 格式的文件'); return;
    }

    setFileName(file.name);

    try {
      setStatus('uploading'); setProgress(10);
      
      const presignRes = await fetch('/api/upload/presign', {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: file.name, fileType: file.type })
      });
      
      if (!presignRes.ok) {
        throw new Error('获取上传地址失败，请检查 Vercel 环境变量配置');
      }
      const { uploadUrl } = await presignRes.json();

      setProgress(50);

      const uploadRes = await fetch(uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/pdf' },
        body: file
      });

      if (!uploadRes.ok) throw new Error('文件上传到云端失败');
      
      setProgress(100);
      setStatus('success');
    } catch (err: any) {
      setStatus('error'); 
      setErrorMessage(err.message || '发生未知错误');
    }
  };

  return (
    <main style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px', fontFamily: 'system-ui, sans-serif' }}>
      <header style={{ marginBottom: '40px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#db0011', display: 'inline-block' }}></span>
          <span style={{ fontSize: '12px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px', color: '#666' }}>HSBC PDF to Excel</span>
        </div>
        <h1 style={{ marginTop: '20px', fontSize: '28px', fontWeight: 'bold', lineHeight: '1.2' }}>
          汇丰银行流水，<br/>三步转成 Excel。
        </h1>
        <p style={{ marginTop: '12px', fontSize: '14px', color: '#555', lineHeight: '1.5' }}>
          上传 PDF 结单，自动识别表格结构，导出可编辑的 .xlsx。 为会计师与小企业主设计。
        </p>
      </header>

      <div style={{ width: '100%' }}>
        {status === 'idle' && (
          <div style={{ position: 'relative', border: '2px dashed #ccc', borderRadius: '12px', padding: '60px 20px', textAlign: 'center' }}>
            <p style={{ fontSize: '16px', fontWeight: '500', margin: '0 0 8px 0' }}>点击选择文件上传</p>
            <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>汇丰银行（香港）结单 · 最大 50 MB</p>
            {/* 这里的 input 被绝对定位覆盖了整个区域，并且完全透明，点击框就是点它 */}
            <input 
              type="file" 
              accept=".pdf" 
              onChange={handleFileSelect} 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} 
            />
          </div>
        )}

        {status === 'uploading' && (
          <div style={{ border: '1px solid #eee', borderRadius: '12px', padding: '40px', textAlign: 'center' }}>
            <p style={{ fontWeight: 'bold' }}>正在上传 {fileName}... {progress}%</p>
            <div style={{ height: '8px', backgroundColor: '#eee', borderRadius: '4px', marginTop: '10px' }}>
              <div style={{ height: '100%', backgroundColor: '#db0011', width: `${progress}%`, borderRadius: '4px', transition: 'width 0.3s' }}></div>
            </div>
          </div>
        )}

        {status === 'success' && (
          <div style={{ border: '1px solid #10b981', borderRadius: '12px', padding: '40px', textAlign: 'center', backgroundColor: '#ecfdf5' }}>
            <p style={{ color: '#047857', fontWeight: 'bold', fontSize: '18px' }}>文件上传成功！</p>
            <p style={{ color: '#065f46', fontSize: '14px' }}>R2 连接已打通，接下来准备接入转换。</p>
            <button onClick={() => setStatus('idle')} style={{ marginTop: '20px', padding: '8px 16px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '6px' }}>重新上传</button>
          </div>
        )}

        {status === 'error' && (
          <div style={{ border: '1px solid #ef4444', borderRadius: '12px', padding: '40px', textAlign: 'center', backgroundColor: '#fef2f2' }}>
            <p style={{ color: '#b91c1c', fontWeight: 'bold' }}>出错了</p>
            <p style={{ color: '#991b1b', fontSize: '14px' }}>{errorMessage}</p>
            <button onClick={() => setStatus('idle')} style={{ marginTop: '20px', padding: '8px 16px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px' }}>返回重试</button>
          </div>
        )}
      </div>

      <footer style={{ marginTop: '60px', fontSize: '11px', color: '#888', display: 'flex', gap: '10px' }}>
        <span>传输全程加密</span>
        <span>·</span>
        <span>文件 1 小时内自动删除</span>
        <span>·</span>
        <span>不在服务器留存副本</span>
      </footer>
    </main>
  );
}
