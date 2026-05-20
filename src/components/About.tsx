export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">회사 소개</h2>
        <p className="text-lg text-gray-600 text-center mb-16 max-w-2xl mx-auto">
          저희는 고객의 성공을 최우선으로 생각하며, 지속적인 혁신을 통해 업계를 선도하고 있습니다.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-2xl bg-blue-50">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">미션</h3>
            <p className="text-gray-600">고객에게 최고의 가치를 제공하여 함께 성장합니다.</p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-indigo-50">
            <div className="text-4xl mb-4">🔭</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">비전</h3>
            <p className="text-gray-600">기술과 혁신으로 더 나은 세상을 만들어 나갑니다.</p>
          </div>
          <div className="text-center p-6 rounded-2xl bg-purple-50">
            <div className="text-4xl mb-4">💎</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">핵심 가치</h3>
            <p className="text-gray-600">신뢰, 열정, 협력을 바탕으로 매일 발전합니다.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
