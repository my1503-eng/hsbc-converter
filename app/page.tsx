import Converter from '../components/converter';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col px-5 py-14 sm:py-20">
      <header className="mb-10">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-600" aria-hidden="true"></span>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-500">HSBC PDF to Excel</span>
        </div>
        <h1 className="mt-5 text-[26px] font-semibold leading-tight tracking-tight sm:text-3xl">
          汇丰银行流水，<br className="sm:hidden"/>三步转成 Excel。
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          上传 PDF 结单，自动识别表格结构，导出可编辑的 .xlsx。 为会计师与小企业主设计。
        </p>
      </header>
      <div className="w-full">
        <Converter />
      </div>
      <footer className="mt-auto pt-16">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-400">
          <span>传输全程加密</span>
          <span aria-hidden="true">·</span>
          <span>文件 1 小时内自动删除</span>
          <span aria-hidden="true">·</span>
          <span>不在服务器留存副本</span>
        </div>
      </footer>
    </main>
  );
}
