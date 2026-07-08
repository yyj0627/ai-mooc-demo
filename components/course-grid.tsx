'use client';

import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

export interface CourseData {
  id: string;
  category: string;
  title: string;
  desc: string;
  level: string;
  teacher: string;
  teacherInitial: string;
  units: string;
  features: string;
  image: string;
  classroomId?: string; // 已生成的课堂 ID
}

export const demoCourses: CourseData[] = [
  {
    id: 'accounting',
    category: '财经商贸 · 大数据与会计',
    title: '基础会计与财务实务',
    desc: '从会计要素、借贷记账到编制报表，AI 教师带做真实账务案例，随堂批改分录。',
    level: '专科 · 专业核心课',
    teacher: 'AI 教师 · 会计实务组',
    teacherInitial: '李',
    units: '6 单元 · 4 测评',
    features: '',
    image: '/img/accounting.jpg',
    classroomId: 'UgQWJq0Pn9',
  },
  {
    id: 'ecommerce',
    category: '财经商贸 · 电子商务',
    title: '电子商务运营实务',
    desc: '店铺搭建、选品、直通车投放到数据复盘，围绕真实店铺情境边讲边练。',
    level: '本 / 专科 · 专业核心课',
    teacher: 'AI 教师 · 电商运营组',
    teacherInitial: '陈',
    units: '8 单元 · 含实训',
    features: '',
    image: '/img/ecommerce.jpg',
  },
  {
    id: 'python',
    category: '信息技术 · 计算机应用技术',
    title: 'Python 程序设计基础',
    desc: '变量、流程控制到函数与文件读写，浏览器内在线编程，写完即刻运行、即时纠错。',
    level: '专科 · 专业核心课',
    teacher: 'AI 教师 · 程序设计组',
    teacherInitial: '吴',
    units: '10 单元 · 在线编程',
    features: '',
    image: '/img/computer.jpg',
  },
  {
    id: 'preschool',
    category: '教育与文化 · 学前教育',
    title: '幼儿园活动设计与指导',
    desc: '五大领域活动如何设计与组织，AI 同学扮演不同年龄幼儿，模拟真实课堂情境演练。',
    level: '本科 · 专业核心课',
    teacher: 'AI 教师 · 学前教育组',
    teacherInitial: '周',
    units: '7 单元 · 情境演练',
    features: '',
    image: '/img/preschool.jpg',
  },
  {
    id: 'marketing',
    category: '经营管理 · 市场营销',
    title: '市场调研与营销策划',
    desc: '从需求洞察到策划一份完整营销方案，AI 教师带拆解真实品牌获客案例。',
    level: '本 / 专科 · 专业核心课',
    teacher: 'AI 教师 · 营销策划组',
    teacherInitial: '黄',
    units: '6 单元 · 案例驱动',
    features: '',
    image: '/img/marketing.jpg',
  },
  {
    id: 'business',
    category: '经营管理 · 工商企业管理',
    title: '现代企业管理概论',
    desc: '组织、计划、领导与控制四大职能，用企业沙盘情境组织 AI 同学圆桌研讨。',
    level: '专科 · 专业核心课',
    teacher: 'AI 教师 · 企业管理组',
    teacherInitial: '张',
    units: '6 单元 · 圆桌研讨',
    features: '',
    image: '/img/business.jpg',
  },
];

export function CourseGrid({
  courses,
  onCourseClick,
}: {
  courses: CourseData[];
  onCourseClick: (course: CourseData) => void;
}) {
  return (
    <section
      id="courses"
      className="mx-auto w-full max-w-[1160px] px-7 py-0"
    >
      {/* Section title */}
      <div className="mb-[22px] mt-16 flex items-end justify-between gap-5 flex-wrap">
        <div></div>
      </div>

      {/* Category filters */}
      <div className="mb-[22px] mt-[6px] flex gap-2 flex-wrap">
        {['全部专业', '财经商贸', '信息技术', '教育与文化', '经营管理'].map((cat) => (
          <button
            key={cat}
            className={cn(
              'rounded-sm border px-[15px] py-2 text-[14px] cursor-pointer transition-colors',
              cat === '全部专业'
                ? 'border-[#123a5e] text-white'
                : 'border-[#e3ddd0] text-[#5b6675] hover:border-[#123a5e] hover:text-white',
            )}
            style={cat === '全部专业' ? { background: '#123a5e' } : { background: 'transparent' }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Course grid */}
      <div className="grid gap-[26px] mb-5" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onClick={() => onCourseClick(course)}
          />
        ))}
      </div>
    </section>
  );
}

function CourseCard({
  course,
  onClick,
}: {
  course: CourseData;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-sm border bg-white transition-all hover:-translate-y-[3px]"
      style={{
        borderColor: '#e3ddd0',
        boxShadow: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 14px 30px rgba(18,58,94,0.12)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden" style={{ background: '#efe9dd' }}>
        <div
          className="h-full w-full bg-cover bg-center transition-transform duration-400 group-hover:scale-105"
          style={{ backgroundImage: `url(${course.image})` }}
        />
        <span
          className="absolute left-3 top-3 rounded-sm px-[10px] py-1 text-[12px] text-white backdrop-blur-sm"
          style={{ background: 'rgba(18,58,94,0.86)' }}
        >
          {course.level}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div
          className="text-[12.5px] font-semibold tracking-[0.04em]"
          style={{ color: '#9a7422' }}
        >
          {course.category}
        </div>
        <h3
          className="my-[7px] text-[19px] leading-[1.4]"
          style={{ fontFamily: 'var(--font-serif)', color: '#1b2430' }}
        >
          {course.title}
        </h3>
        <p className="mb-4 flex-1 text-[14px]" style={{ color: '#5b6675' }}>
          {course.desc}
        </p>

        {/* Footer */}
        <div
          className="flex items-center gap-[10px] border-t pt-[14px] text-[13px]"
          style={{ borderColor: '#e3ddd0', color: '#5b6675' }}
        >
          <span
            className="flex h-[30px] w-[30px] items-center justify-center rounded-full text-[14px] text-white"
            style={{ background: '#123a5e', fontFamily: 'var(--font-serif)' }}
          >
            {course.teacherInitial}
          </span>
          <span>{course.teacher}</span>
          <span className="ml-auto font-semibold" style={{ color: '#123a5e' }}>
            {course.units}
          </span>
        </div>
      </div>
    </div>
  );
}
