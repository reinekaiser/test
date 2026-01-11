// src/pages/Home.jsx
import React from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';

const Home = () => {
    // Dữ liệu giả lập
    const personalInfo = {
        // 1. Tên thật (Nếu tên bạn không phải Ngô Quyền, hãy sửa lại nhé)
        name: "Nguyen Van Dev",

        // 2. Title: Chứa trọn bộ kỹ năng Fullstack để bắt được nhiều từ khóa nhất
        title: "Lập trình viên Fullstack (ReactJS & Java Spring Boot) | NLP Researcher",

        // 3. Description: Đoạn này cực quan trọng. Google sẽ hiển thị đoạn này.
        // Tôi đã lồng ghép các từ khóa: "Thiết kế web", "Spring Boot", "MongoDB", "NLP".
        description: "Portfolio của Ngô Quyền - Chuyên phát triển ứng dụng web hiệu năng cao với ReactJS, Java Spring Boot và MongoDB. Đam mê nghiên cứu Xử lý ngôn ngữ tự nhiên (NLP) và AI.",

        projects: [
            {
                id: 1,
                title: "NewZLearn - Hệ thống E-learning Đa nền tảng",
                // Mô tả này chứng minh bạn làm được dự án thực tế phức tạp
                desc: "Nền tảng học trực tuyến toàn diện. Frontend xây dựng bằng ReactJS (Vite) tối ưu SEO. Backend sử dụng Java Spring Boot và MongoDB để xử lý dữ liệu lớn.",
                tech: ["ReactJS", "Spring Boot", "MongoDB", "Tailwind"],
            },
            {
                id: 2,
                title: "Vagabond - Ứng dụng Travel Booking",
                // Nhấn mạnh vào tính năng thanh toán và bản đồ -> Kỹ năng cao cấp
                desc: "Website đặt tour du lịch tích hợp bản đồ số và cổng thanh toán PayPal. Giao diện hiện đại, trải nghiệm người dùng (UX) mượt mà.",
                tech: ["React", "PayPal Integration", "Google Maps API"],
            },
            {
                id: 3,
                title: "NLP Research - Factual Error Correction",
                // Dự án học thuật -> Chứng minh tư duy logic và khả năng nghiên cứu
                desc: "Nghiên cứu về chỉnh sửa lỗi sai sự thật trong văn bản sử dụng các mô hình ngôn ngữ lớn (LLMs) và kỹ thuật Prompt Engineering.",
                tech: ["NLP", "Python", "LLMs"],
            }
        ]
    };

    return (
        <div className="min-h-screen font-sans bg-slate-50 text-slate-900">
            {/* --- SEO START (React 19 Native Support) --- */}
            {/* Các thẻ này sẽ tự động được đẩy lên <head> của trang */}
            <title>{`${personalInfo.name} - Trang Chủ`}</title>
            <meta name="description" content={personalInfo.description} />
            <meta property="og:title" content={personalInfo.name} />
            <meta property="og:description" content={personalInfo.description} />
            {/* --- SEO END --- */}

            {/* Header Section */}
            <header className="bg-white shadow-sm">
                <div className="max-w-4xl mx-auto py-16 px-4 text-center">
                    <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">
                        {personalInfo.name}
                    </h1>
                    <p className="mt-4 text-xl text-slate-600">
                        {personalInfo.title}
                    </p>
                    <div className="mt-6 flex justify-center space-x-6">
                        <button className="text-slate-400 hover:text-slate-600"><Github className="h-6 w-6" /></button>
                        <button className="text-slate-400 hover:text-slate-600"><Linkedin className="h-6 w-6" /></button>
                        <button className="text-slate-400 hover:text-slate-600"><Mail className="h-6 w-6" /></button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="w-full mx-auto px-4 py-12">
                <section className="mb-16">
                    <h2 className="text-2xl font-bold text-slate-900 mb-4 border-b pb-2">Giới thiệu</h2>
                    <p className="text-slate-600 leading-relaxed">
                        Xin chào, đây là trang Portfolio demo được xây dựng với cấu trúc <strong>React Router Dom</strong> và <strong>React 19</strong>.
                        Cấu trúc này giúp dễ dàng mở rộng thêm nhiều trang con sau này.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b pb-2">Dự án</h2>
                    <div className="grid gap-6 md:grid-cols-2">
                        {personalInfo.projects.map((project) => (
                            <article key={project.id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition-shadow border border-slate-100">
                                <h3 className="text-xl font-semibold text-slate-900 flex items-center justify-between">
                                    {project.title}
                                    <ExternalLink className="h-4 w-4 text-slate-400" />
                                </h3>
                                <p className="mt-2 text-slate-600 text-sm">{project.desc}</p>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-md">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>

            <footer className="bg-white border-t mt-12 py-8 text-center text-slate-500 text-sm">
                <p>&copy; 2026 {personalInfo.name}.</p>
            </footer>
        </div>
    );
}

export default Home;