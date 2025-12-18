import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Heading1 } from 'lucide-react';

const Projects: React.FC = () => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState<number | null>(null);

  const projects = [
    // {
    //   title: "Ubi",
    //   description: "현실과 가상을 잇는 RSNS 플랫폼",
    //   details: (
    //     <div className="text-secondary small">
    //       <p>
    //         Ubi는 현실과 가상을 잇는 SNS 플랫폼으로,
    //         위치 기반 서비스와 전화번호 기반 친구 추가 기능을 제공합니다.
    //       </p>
    //       <p>
    //         iOS 앱 개발을 담당했으며, SwiftUI를 사용하여 직관적인 UI를 구현하고
    //         연락처 기반 친구 추가 기능을 개발했습니다.
    //       </p>
    //       <a
    //         href="https://github.com/switch-team"
    //         target="_blank"
    //         rel="noopener noreferrer"
    //       >
    //       <img
    //         src="/assets/ubi.png"
    //         alt="Ubi iOS App Preview"
    //         className="rounded-3 shadow-sm mt-3"
    //         style={{
    //           width: '10%',      // 👉 여기서 너비 조절 (예: 50~80%)
    //           height: 'auto',    // 세로 자동 비율 유지
    //           display: 'block',
    //         }}
    //       />
    //       </a>
    //     </div>
    //   ),
    //   link: 'https://github.com/switch-team',
    // },
    {
      title: "kkutuhelper",
      description: "'끄투코리아' 단어 추천 프로그램",
      details: (
        <div className="text-secondary small">
          <h5> 끝말잇기 실시간 단어 추천 시스템 </h5>
          <p>
            브라우저 확장 + <code>Python</code> 오버레이 + <code>WebSocket</code>으로 연결된 실시간 단어 추천 자동화 도구입니다.
          </p>
          <h6>🌐 웹 확장 프로그램</h6>
          <p>
            <code>MutationObserver</code>로 턴 글자만 감지해서 즉시 Python으로 전송.<br></br>
            두음법칙 처리, 단일 <code>WebSocket</code> 유지, Chrome/Firefox 완전 호환.
          </p>
          <h6>🔌 Python WebSocket 서버</h6>
          <p>
            <code>asyncio</code> + <code>websockets</code>로 고속·안정 통신.<br></br>
            브라우저 → <code>Python</code> UI 전달을 스레드 세이프하게 처리.
          </p>
          <h6>🖥️ 투명 오버레이(Python UI)</h6>
          <p>
            Always-on-top 투명 Overlay, 드래그 이동이 가능.<br></br>
            게임 화면 위에 실시간 추천 결과 표시.
          </p>
          <h6>📝 단어 추천 엔진</h6>
          <p>
            웹페이지 내 단어 API가 없음!!<br></br>
            로컬 <code>words.txt</code> 기반 prefix 매칭<br></br>
            두음법칙·멀티 prefix 지원, 긴 단어 우선 추천.<br></br>
            추천 실패 단어는 <code>deadlocked.txt</code>에 자동 기록해 사전 강화
          </p>
          <h6>⚙️ 전체 구조</h6>
          <p><code>Kkutu 화면<br></br>
            → 확장 프로그램<br></br>
            → WebSocket<br></br>
            → Python 오버레이<br></br>
            → 즉시 출력</code></p>
          <a href="https://github.com/Junha7777/kkutuhelper" target="_blank" rel="noopener noreferrer">
            <img
              src="/assets/kkutukorea.png"
              alt="kkutukorea Preview"
              className="rounded-3 shadow-sm mt-2 w-2"
              style={{
                width: '10%',
                height: 'auto',
                display: 'block',
              }}
            />
          </a>
        </div>
      ),
      link: 'https://github.com/Junha7777/kkutuhelper',
      notion: 'https://kkutuhelper.notion.site/kkutu-helper',
    },
    {
      title: "Texas Hold'em Poker",
      description: "Texas Hold'em Poker 게임",
      details: (
        <div className="text-secondary small">
          <h5> Texas Hold’em – User vs CPU </h5>
            <p>
              React + TypeScript로 구현한 텍사스 홀덤 포커 게임입니다.<br></br>
              상태 기반으로 카드·칩·턴·라운드 진행을 전부 관리하며 실제 포커 흐름 그대로 재현했습니다.
            </p>

            <h6>🎮 게임 로직</h6>
            <p>
              <code>useState</code>, <code>useEffect</code>로 카드 분배 → Flop → Turn → River → Showdown을 단계별로 UI에 즉시 반영.<br></br>
              덱은 <code>Fisher–Yates</code> 셔플, 카드 구조는 플레이어/CPU 2장 + 커뮤니티 5장.<br></br>
              칩·pot·턴 상태를 모두 React 상태로 관리해 실시간 변동.
            </p>

            <h6>🧠 족보 판별</h6>
            <p>
              <code>rank</code>·<code>suit</code> 분리 → 같은 숫자 개수, 연속 여부, 문양 개수 기반으로 족보 계산.
            </p>

            <h6>🤖 CPU AI</h6>
            <p>
              족보 강도 + 랜덤 블러핑 확률로 행동 결정.<br></br>
              Raise에 대한 Call/Fold 판단도 핸드 강도 기반.<br></br>
              강한 패일수록 공격적으로, 약해도 일정 확률로 블러핑해 패턴화 방지.
            </p>

            <h6>💰 칩 & 베팅</h6>
            <p>
              동일한 시작 칩 → pot 누적 → 승자가 pot 전액 획득.<br></br>
              칩 0 이하 시 Game Over 처리.
            </p>

            <h6>🎨 UI / UX</h6>
            <p>
              <code>TailwindCSS</code>로 포커 테이블 스타일 구성.<br></br>
              카드·칩·버튼을 한눈에 보이도록 중앙 배치.<br></br>
              <code>Vite</code> 기반으로 빠른 HMR, 가벼운 번들 유지.
            </p>

            <h6>⚙️ 전체 구조</h6>
            <p>
              <code>
                카드/칩 상태<br></br>
                → 족보 계산<br></br>
                → CPU 의사결정<br></br>
                → pot 정산<br></br>
                → UI 렌더링 및 메시지 출력
              </code>
            </p>
          <a
            href="https://poker-by-delta.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              color: '#0070f3',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            Poker
          </a>
        </div>
      ),
      link: 'https://github.com/Junha7777/react-poker',
    },
    {
      title: "vs Stockfish",
      description: "스톡피시와 대국하는 체스 웹앱",
      details: (
        <div className="text-secondary small">
          <h5> Stockfish 1v1 Chess – React 기반 체스 대전 웹앱 </h5>
          <p>
            React + TypeScript 기반으로 구현한 체스 게임으로, Stockfish 엔진과 1:1로 대국할 수 있는 웹 애플리케이션입니다.<br/>
            Chess.js로 체스 규칙을 처리하고, FEN 기반으로 Stockfish API를 호출해 실제 엔진과 유사한 수준의 플레이 경험을 제공합니다.
          </p>

          <h6>♟️ 체스 게임 로직 (React + TypeScript)</h6>
          <p>
            <code>useState, useMemo, useCallback</code>으로 보드 상태·선택 기물·합법 수·턴 진행 관리. <br></br>
            <code>Chess.js</code>가 FEN 기반으로 합법 수·체크·체크메이트·스테일메이트·삼중반복·50수 룰 전부 처리.<br></br>
            클릭하면 이동 가능 칸 즉시 하이라이트.
          </p>

          <h6>🧠 Stockfish 엔진 연동</h6>
          <p>
            FEN + depth를 Stockfish API로 보내서 bestmove / 평가값 / mate 정보 받아 적용.<br></br>
            Depth 6~15 조절 가능. 엔진 Thinking 상태도 UI에 표시.<br></br>
            AI ON/OFF 기능으로 직접 양측 말 조작도 가능.
          </p>

          <h6>♜ 프로모션 & 이동 처리</h6>
          <p>
            폰이 마지막 rank 도달 시 승격 모달로 원하는 기물 선택.<br></br>
            마지막 이동·체크 상태 모두 색상으로 피드백 강화.
          </p>

          <h6>🎨 UI / UX</h6>
          <p>
            TTailwindCSS로 반응형 체스보드 구성.<br></br>
            선택 칸, 합법 수, 최근 이동 모두 시각적으로 구분.<br></br>
            보드 Flip 기능 제공 → 백/흑 시점 전환.<br></br>
            모바일에서도 비율 깨지지 않도록 반응형 최적화.
          </p>

          <h6>⚙️ 전체 구조</h6>
          <p>
            <code>
              React 상태<br></br>
              → Chess.js로 룰 처리 & FEN 생성<br></br>
              → Stockfish API 응답<br></br>
              → 기물 이동·승격 처리<br></br>
              → UI 렌더링 & 게임 종료 판정
            </code>
          </p>

          <h6>🚀 배포</h6>
          <p>
            Vite로 빌드, Netlify 배포<br></br>
            브라우저만 있으면 누구나 즉시 AI 체스 플레이가 가능.
          </p>
          <a
            href="https://vs-stockfish.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              color: '#0070f3',
              textDecoration: 'none',
              display: 'inline-block'
            }}
          >
            VS Stockfish
          </a>
        </div>
      ),
      link: 'https://github.com/Junha7777/stockfish-chess',
    },
  ];

  return (
    <section
      id="projects"
      className="container-fluid bg-light py-5 px-4"
    >
      <motion.div
        className="container"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-center mb-5">{t('projects')}</h2>

        <motion.div layout>
          <div className="row justify-content-center">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                className="col-md-5 mb-4"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                layout
              >
                <div
                  className="card border rounded-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
                  onClick={() => setSelected(index)}
                >
                  <div className="card-body px-4 py-4">
                    <h5 className="card-title mb-2">{project.title}</h5>
                    <p className="card-text text-muted">{project.description}</p>
                    <div className="mt-3 d-flex align-items-center gap-2">
                      <a
                        href={project.link}
                        className="btn btn-primary"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Github
                      </a>
                      {project.notion && (
                        <a
                          href={project.notion}
                          onClick={(e) => e.stopPropagation()}
                          className="btn border border-dark bg-dark text-white hover:bg-white hover:text-dark transition-all"
                        >
                          Notion
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 자연스럽게 밀리는 모달 카드 */}
          <AnimatePresence mode="wait">
            {selected !== null && (
              <motion.div
                key="project-modal"
                layout
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  layout: { duration: 0.3 },
                  opacity: { duration: 0.25 },
                  y: { duration: 0.25 }
                }}
                className="mt-4 mb-5"
              >
                <motion.div
                  layout
                  className="bg-white rounded-4 shadow-lg border border-gray-200 p-5"
                >
                  <h3 className="text-xl fw-semibold mb-2 text-dark">
                    {projects[selected].title}
                  </h3>
                  <p className="text-muted mb-3">{projects[selected].description}</p>
                  <div
                    style={{ whiteSpace: 'pre-line', wordBreak: 'break-word' }}
                    className="border-top pt-3 text-secondary small whitespace-pre-line break-words">
                    {projects[selected].details}
                  </div>

                  <div className="mt-4 d-flex justify-content-between gap-2">
                    <div className="d-flex gap-2">
                      <a
                        href={projects[selected].link}
                        target="_blank"
                        className="btn btn-outline-dark btn-sm"
                      >
                        Github
                      </a>
                      {projects[selected].notion && (
                        <a
                          href={projects[selected].notion}
                          target="_blank"
                          className="btn btn-outline-secondary btn-sm"
                        >
                          Notion
                        </a>
                      )}
                    </div>
                    <button
                      onClick={() => setSelected(null)}
                      className="btn btn-primary btn-sm border-0 text-white px-3"
                    >
                      닫기
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Projects;
