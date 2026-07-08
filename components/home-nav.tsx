'use client';

import Link from 'next/link';
import { cn } from '@/lib/utils';

export function HomeNav() {
  return (
    <nav
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'rgba(246, 243, 236, 0.92)',
        borderColor: '#e3ddd0',
      }}
    >
      <div className="mx-auto flex h-[66px] max-w-[1160px] items-center gap-[34px] px-7">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-[11px] no-underline">
          <span
            className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-[1.5px] text-[17px] font-semibold"
            style={{ borderColor: '#123a5e', color: '#123a5e', fontFamily: 'var(--font-serif)' }}
          >
            涌
          </span>
          <span
            className="text-[21px] font-semibold tracking-wide"
            style={{ color: '#123a5e', fontFamily: 'var(--font-serif)' }}
          >
            涌现AI慕课平台
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex gap-[26px] text-[15px]" style={{ color: '#5b6675' }}>
          <Link href="#courses" className="border-b-2 border-transparent px-0 py-1 hover:border-[#9a7422] hover:text-[#123a5e]">
            课程中心
          </Link>
          <span className="cursor-pointer border-b-2 border-transparent px-0 py-1 hover:border-[#9a7422] hover:text-[#123a5e]">
            专业群
          </span>
          <span className="cursor-pointer border-b-2 border-transparent px-0 py-1 hover:border-[#9a7422] hover:text-[#123a5e]">
            院校合作
          </span>
          <span className="cursor-pointer border-b-2 border-transparent px-0 py-1 hover:border-[#9a7422] hover:text-[#123a5e]">
            教学成效
          </span>
          <span className="cursor-pointer border-b-2 border-transparent px-0 py-1 hover:border-[#9a7422] hover:text-[#123a5e]">
            关于我们
          </span>
        </div>

        <div className="flex-1" />

        {/* CTA */}
        <a
          href="#generate"
          className="rounded px-4 py-2 text-[14px] transition-colors"
          style={{ color: '#123a5e', border: '1px solid #123a5e' }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#123a5e';
            e.currentTarget.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#123a5e';
          }}
        >
          院校版预约演示
        </a>
      </div>
    </nav>
  );
}
