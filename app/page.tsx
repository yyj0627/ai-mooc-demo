'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { toast } from 'sonner';
import { HomeNav } from '@/components/home-nav';
import { CourseGrid, demoCourses } from '@/components/course-grid';

export default function HomePage() {
  const router = useRouter();
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCourseClick = (course: typeof demoCourses[number]) => {
    if (course.classroomId) {
      router.push(`/classroom/${course.classroomId}`);
    } else {
      if (inputRef.current) {
        inputRef.current.value = course.title;
        setInput(course.title);
      }
      toast.info('请先配置 API Key 后，在下方输入框生成课程');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <HomeNav />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #123a5e 0%, #0d2b45 40%, #1a4a6e 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/img/hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative max-w-6xl mx-auto px-6 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground/80 text-sm font-medium mb-6">
              面向职业院校的智能教学平台
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 font-[family-name:var(--font-serif)]">
              把每一门专业课，
              <br />
              建成一间可对话的 AI 课堂
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto mb-10">
              上传课程资料或输入主题，AI 自动生成带幻灯、测验、实训的完整课堂。AI
              教师主讲，AI 同学伴学，随时打断提问。
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="relative w-full max-w-md">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="输入课程主题，如：基础会计与财务实务"
                  className="w-full px-5 py-3.5 rounded-lg bg-white/10 backdrop-blur border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary-foreground/30"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && input.trim()) {
                      sessionStorage.setItem(
                        'generationParams',
                        JSON.stringify({ requirement: input.trim() })
                      );
                      sessionStorage.setItem(
                        'generationSession',
                        JSON.stringify({
                          previewPhase: 'preparing',
                          requirements: { requirement: input.trim(), interactiveMode: true },
                        })
                      );
                      router.push('/generation-preview');
                    }
                  }}
                />
              </div>
              <button
                onClick={() => {
                  if (input.trim()) {
                    sessionStorage.setItem(
                      'generationParams',
                      JSON.stringify({ requirement: input.trim() })
                    );
                    sessionStorage.setItem(
                      'generationSession',
                      JSON.stringify({
                        previewPhase: 'preparing',
                        requirements: { requirement: input.trim(), interactiveMode: true },
                      })
                    );
                    router.push('/generation-preview');
                  }
                }}
                disabled={!input.trim()}
                className="px-8 py-3.5 rounded-lg font-semibold transition-all whitespace-nowrap"
                style={{ background: '#9a7422', color: '#fff' }}
              >
                生成课程
              </button>
            </div>

            <div className="flex justify-center gap-8 mt-10 text-primary-foreground/60 text-sm">
              <div>
                <span className="block text-2xl font-bold text-primary-foreground/90">6</span>
                示范课程
              </div>
              <div>
                <span className="block text-2xl font-bold text-primary-foreground/90">AI</span>
                多智能体课堂
              </div>
              <div>
                <span className="block text-2xl font-bold text-primary-foreground/90">实时</span>
                TTS 语音讲解
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Course Grid */}
      <section className="max-w-6xl mx-auto px-6 py-4">
        <div className="text-center mb-2">
          <h2 className="text-3xl font-bold font-[family-name:var(--font-serif)] mb-3 mt-4" style={{ color: '#9a7422' }}>
            课程中心
          </h2>
        </div>
        <CourseGrid courses={demoCourses} onCourseClick={handleCourseClick} />
      </section>

      {/* Footer */}
      <footer style={{ background: '#123a5e' }} className="text-primary-foreground/70 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-primary-foreground text-lg mb-3 font-[family-name:var(--font-serif)]">
                涌现AI慕课平台
              </h3>
              <p className="text-sm text-primary-foreground/50">
                面向职业院校的 AI 互动课程平台，自主生成课程、多智能体交互、随堂测验与实训。
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-primary-foreground mb-3">课程中心</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/50">
                <li>基础会计与财务实务</li>
                <li>电子商务运营实务</li>
                <li>Python 程序设计基础</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary-foreground mb-3">关于</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/50">
                <li>自主研发 · 多智能体课堂引擎</li>
                <li>多智能体课堂引擎</li>
                <li>面向广东开放大学</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/10 pt-6 text-center text-sm text-primary-foreground/40">
            © 2026 涌现AI慕课平台 · demo演示版本
          </div>
        </div>
      </footer>
    </div>
  );
}
