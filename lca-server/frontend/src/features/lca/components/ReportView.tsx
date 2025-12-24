export function ReportView() {
  return (
    <div className="h-full overflow-y-auto bg-white">
      <div className="max-w-4xl mx-auto p-8 lg:p-12">
        <h1 className="text-3xl text-gray-900 mb-4">
          ?�간 기후 공시 보고??(IFRS S2 기반)
        </h1>
        <p className="text-gray-600 mb-8">
          �?보고?�는 AI ESG Consultant?�???�?�형 ?�보 ?�집 �?검증을 ?�해
          ?�성?�었?�니?? (버전: v1.0)
        </p>

        {/* ?�션 1 */}
        <section className="mb-10">
          <h2 className="text-2xl text-gray-800 border-b-2 border-blue-500 pb-2 mb-4">
            1. Governance (S2-5)
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>
              ?�사??기후 관??리스??�?기회???�???�과?�인 감독???�해
              ?�사???�하 &apos;지?��??�경?�위?�회&apos;�??�치?�여 ?�영?�고 ?�습?�다.
              ?�원?�는 분기별로 기후 관??주요 ?�건??보고받고, 관???�략 �?              ?�과�?감독?�니??
            </p>
            <p>
              경영진�? ?�원?�에???�인??기후 ?�략???�행?�며, 기후 리스??              ?�별 �??��????�??책임??집니??
            </p>
          </div>
        </section>

        {/* ?�션 2 */}
        <section className="mb-10">
          <h2 className="text-2xl text-gray-800 border-b-2 border-blue-500 pb-2 mb-4">
            2. Risks & Opportunities (S2-7)
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>
              ?�사???�기, 중기, ?�기??걸쳐 ?�별??주요 기후 관??리스?��?
              기회�?관리합?�다. 주요 ?�환 리스?�로???�소 배출 규제 강화가
              ?�으�? 물리??리스?�로??극한 기후 ?�상 증�?�??�별?��??�니??
            </p>
            <p>
              기회 ?�인?�로???�?�소 ?�품 �??�비???�장 ?��?�??�별?�고, 관??              기술 개발??R&D ?�자�?집중?�고 ?�습?�다.
            </p>
          </div>
        </section>

        {/* ?�션 3 */}
        <section className="mb-10">
          <h2 className="text-2xl text-gray-800 border-b-2 border-blue-500 pb-2 mb-4">
            3. Metrics & Targets (S2-15)
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
            <p>
              ?�사???�실가??배출?��? 2023??기�??�도) ?��?2030?�까지 Scope
              1, 2 배출?�을 40% 감축?�는 것을 목표�??�니??
            </p>
            <p className="text-gray-800">주요 지??</p>
            <ul className="list-disc pl-5">
              <li>Scope 1 배출??(tCO2e)</li>
              <li>Scope 2 배출??(Market-based, tCO2e)</li>
              <li>기후 관???�환 리스?�에 ?�출???�산 (금액)</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
