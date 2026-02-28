import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* 上半部分：意境图片 */}
      <section className="relative h-[65vh] w-full">
        <Image
          src="/flower.jpg"
          alt="Flower"
          fill
          className="object-cover object-[center_90%] contrast-110 saturate-110"
          priority
        />

        {/* 底部渐变遮罩 */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent"></div>

      </section>

      {/* 文字介绍（位于图片与留白交界处） */}
      <section className="relative -mt-15 max-w-4xl mx-auto px-6 text-center">

        <div className="bg-white/60 backdrop-blur-md rounded-3xl shadow-xl p-12">

          <h1 className="text-5xl md:text-5xl font-extrabold mb-6 tracking-tight">
            F-Jane
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed mb-10">
            记录我在这个世界的脚印，构建属于自己的长期主义空间。
          </p>

          <div className="flex justify-center gap-6">
            <a
              href="/about"
              className="px-6 py-3 bg-black text-white rounded-xl text-lg hover:opacity-80 transition"
            >
              关于我
            </a>

            <a
              href="/notes"
              className="px-6 py-3 border border-black rounded-xl text-lg hover:bg-black hover:text-white transition"
            >
              查看笔记
            </a>
          </div>

        </div>
      </section>

      {/* 下方导航卡片区 */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-4 gap-8">

          <a href="/courses" className="p-8 bg-white rounded-2xl shadow hover:shadow-xl transition">
            <h2 className="text-2xl font-bold mb-3">学习</h2>
            <p className="text-gray-500">我的学习路径</p>
          </a>

          <a href="/reading" className="p-8 bg-white rounded-2xl shadow hover:shadow-xl transition">
            <h2 className="text-2xl font-bold mb-3">阅读</h2>
            <p className="text-gray-500">记录阅读观影与思考</p>
          </a>

          <a href="/travel" className="p-8 bg-white rounded-2xl shadow hover:shadow-xl transition">
            <h2 className="text-2xl font-bold mb-3">旅行</h2>
            <p className="text-gray-500">世界与自我探索</p>
          </a>

          <a href="/life" className="p-8 bg-white rounded-2xl shadow hover:shadow-xl transition">
            <h2 className="text-2xl font-bold mb-3">生活</h2>
            <p className="text-gray-500">我的每一天</p>
          </a>

        </div>
      </section>

    </main>
  );
}