export default function Home() {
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
        {/* 这是一个写死的上传框，用来测试排版 */}
        <div style={{ border: '2px dashed #ccc', borderRadius: '12px', padding: '60px 20px', textAlign: 'center', cursor: 'pointer' }}>
          <p style={{ fontSize: '16px', fontWeight: '500', margin: '0 0 8px 0' }}>点击选择文件上传</p>
          <p style={{ fontSize: '14px', color: '#888', margin: 0 }}>汇丰银行（香港）结单 · 最大 50 MB</p>
        </div>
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
