export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-indigo-800 text-white px-6 text-center">
      <h1 className="text-5xl font-bold mb-4">우리 회사에 오신 것을 환영합니다</h1>
      <p className="text-xl text-blue-200 mb-8 max-w-2xl">
        혁신과 신뢰를 바탕으로 더 나은 내일을 만들어 갑니다.
      </p>
      <a
        href="#about"
        className="bg-white text-blue-900 font-semibold px-8 py-3 rounded-full hover:bg-blue-100 transition-colors"
      >
        자세히 알아보기
      </a>
    </section>
  )
}
