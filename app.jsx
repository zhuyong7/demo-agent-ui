import React, { useState } from 'react';
import { CheckCircle2, Circle, Briefcase, Target, Calendar, ChevronRight } from 'lucide-react';

// 模拟数据：你的工作方案
const workPlans = [
  {
    id: 1,
    title: "Q2 核心项目重构1",
    category: "重点项目",
    progress: 75,
    description: "完成前端架构迁移至 React 18，优化首屏加载速度，统一组件库规范。",
    status: "进行中"
  },
  {
    id: 2,
    title: "自动化运维体系搭建",
    category: "技术基建",
    progress: 30,
    description: "引入 Docker 容器化部署，配置 CI/CD 流水线，实现一键发布。",
    status: "规划中"
  },
  {
    id: 3,
    title: "团队技术分享会",
    category: "团队成长",
    progress: 0,
    description: "每周五下午组织内部技术分享，本月主题：AI 辅助编程实践。",
    status: "待开始"
  }
];

// 模拟数据：每日待办
const initialTodos = [
  { id: 1, text: "Review 前端组代码合并请求", completed: true },
  { id: 2, text: "撰写 Q3 产品需求文档初稿", completed: false },
  { id: 3, text: "修复登录页面移动端适配 Bug", completed: false },
  { id: 4, text: "下午 3 点参加产品评审会议", completed: false },
];

export default function WorkDashboard() {
  const [todos, setTodos] = useState(initialTodos);

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const completedCount = todos.filter(t => t.completed).length;
  const progress = Math.round((completedCount / todos.length) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-100">
      {/* 顶部导航与欢迎区 */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-blue-600" />
              我的工作控制台
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {new Date().toLocaleDateString('zh-CN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="hidden sm:block text-right">
            <div className="text-sm font-medium text-blue-600">今日专注度</div>
            <div className="text-xs text-slate-400">{progress}% 完成</div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* 左侧：工作方案 (占据 7/12 宽度) */}
        <section className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-800">核心工作方案</h2>
          </div>

          <div className="grid gap-4">
            {workPlans.map((plan) => (
              <div key={plan.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <span className="inline-block px-2 py-1 text-xs font-semibold rounded bg-blue-50 text-blue-600">
                    {plan.category}
                  </span>
                  <span className="text-xs text-slate-400">{plan.status}</span>
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">{plan.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {plan.description}
                </p>
                {/* 进度条 */}
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                    style={{ width: `${plan.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 右侧：每日待办 (占据 5/12 宽度) */}
        <section className="lg:col-span-5">
          <div className="bg-white rounded-xl shadow-lg border border-slate-100 overflow-hidden sticky top-24">
            <div className="bg-slate-900 p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <h2 className="font-bold">今日待办</h2>
              </div>
              <span className="text-xs bg-slate-700 px-2 py-1 rounded-full">
                {completedCount}/{todos.length}
              </span>
            </div>

            <div className="p-4">
              {todos.length === 0 ? (
                <p className="text-center text-slate-400 py-8">今天没有任务，享受当下！</p>
              ) : (
                <ul className="space-y-3">
                  {todos.map((todo) => (
                    <li 
                      key={todo.id}
                      onClick={() => toggleTodo(todo.id)}
                      className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                        todo.completed 
                          ? 'bg-slate-50 text-slate-400' 
                          : 'bg-white border border-slate-100 hover:border-blue-200 hover:bg-blue-50'
                      }`}
                    >
                      {todo.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-300 flex-shrink-0" />
                      )}
                      <span className={`text-sm ${todo.completed ? 'line-through' : 'text-slate-700'}`}>
                        {todo.text}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            
            {/* 底部激励 */}
            <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-500 italic">
                "种一棵树最好的时间是十年前，其次是现在。"
              </p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}