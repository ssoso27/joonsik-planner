import { useMemo, useState } from "react";
import { DialogService } from "./features/dialog/dialogProvider";
import { GameCore } from "./features/game/gameCore";
import { defaultSoulProfile } from "./features/character/soulProfile";
import { loadPlannerState, savePlannerState } from "./storage/localStore";
import { createHiddenReward, revealHiddenReward } from "./features/sync/friendRewardQueue";
import { GoogleDriveSync } from "./features/sync/googleDriveSync";
import type { PlannerState } from "./types";
import tempCharacter from "./assets/temp-character.svg";
import lockIcon from "./assets/lock-icon.svg";

const dialogService = new DialogService({ useLlm: false });
const gameCore = new GameCore(dialogService);
const driveSync = new GoogleDriveSync();

function App() {
  const [state, setState] = useState<PlannerState>(() => loadPlannerState());
  const [newTask, setNewTask] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [useLlm, setUseLlm] = useState(false);

  const completedTasks = useMemo(() => state.tasks.filter((task) => task.done), [state.tasks]);
  const pendingTasks = useMemo(() => state.tasks.filter((task) => !task.done), [state.tasks]);
  const latestReward = state.rewards[0];
  const progress = Math.min(100, Math.floor((state.points % 300) / 3));
  const characterMood = useMemo(() => {
    if (showRewardModal) return "happy";
    if (pendingTasks.length >= 4) return "focus";
    return "calm";
  }, [pendingTasks.length, showRewardModal]);

  const addTask = () => {
    setState((prev) => gameCore.addTask(prev, newTask));
    setNewTask("");
  };

  const completeTask = async (taskId: string) => {
    const next = await gameCore.completeTask(state, taskId);
    setState(next);
    setShowRewardModal(true);
  };

  const updateNote = (value: string) => {
    setState((prev) => gameCore.updateNote(prev, value));
  };

  const applyDialogSetting = () => {
    dialogService.setConfig({ useLlm, apiKey, model: "easy-chat" });
    setShowSettings(false);
  };

  const createMockSurprise = () => {
    if (!latestReward) return;
    const envelope = createHiddenReward("me", "friend", latestReward);
    const revealed = revealHiddenReward(envelope, state.points);
    if (revealed) {
      setState((prev) => ({ ...prev, latestLine: `${prev.soul.characterName}: 깜짝 보상 공개 완료!` }));
    }
  };

  const setSoulName = (characterName: string) => {
    const next = { ...state, soul: { ...state.soul, characterName: characterName || "Othello" } };
    setState(next);
    savePlannerState(next);
  };

  return (
    <div className="planner-root pixel-shell">
      <header className="panel header-bar pixel-frame">
        <div className="brand-line">
          <strong className="pixel-title">MY PLANNER</strong>
          <span>2026년 4월 29일 (수)</span>
        </div>
        <div className="header-actions">
          <button className="pixel-btn" onClick={() => setShowSettings((prev) => !prev)}>테마 / 설정</button>
          <span>🪙 x{state.rewards.length}</span>
        </div>
      </header>

      <main className="main-layout">
        <section className="left-column">
          <article className="panel pixel-frame">
            <h2 className="section-title">TO-DO LIST</h2>
            <div className="two-col">
              <div>
                <h3>TODAY'S MISSIONS</h3>
                {pendingTasks.map((task) => (
                  <button key={task.id} className="task-item pixel-btn" onClick={() => completeTask(task.id)}>
                    □ {task.title} (+{task.points} pts)
                  </button>
                ))}
                <div className="inline-form">
                  <input className="pixel-input" value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="+ 새 할 일" />
                  <button className="pixel-btn" onClick={addTask}>추가</button>
                </div>
              </div>
              <div>
                <h3>Completed Missions</h3>
                {completedTasks.map((task) => (
                  <div key={task.id} className="done-task">✅ {task.title}</div>
                ))}
              </div>
            </div>
          </article>

          <article className="panel pixel-frame">
            <h2 className="section-title">DAILY NOTES</h2>
            <textarea className="pixel-input" value={state.dailyNotes} onChange={(e) => updateNote(e.target.value)} />
          </article>

          <article className="panel pixel-frame">
            <h2 className="section-title">FEATURE UNLOCKS</h2>
            <p>GALLERY UNLOCK [ === ] (1/5)</p>
            <div className="unlock-row">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div className="lock-card" key={`lock-${idx}`}>
                  <img src={lockIcon} alt="Locked slot" className="lock-icon" />
                </div>
              ))}
            </div>
            <button className="pixel-btn" onClick={createMockSurprise}>포인트로 잠금 해제</button>
          </article>

          <article className="panel pixel-frame">
            <h2 className="section-title">UPCOMING EVENT</h2>
            <p>🎉 5월 5일 어린이날 - 스페셜 스토리!</p>
          </article>
        </section>

        <section className="right-column">
          <article className="panel pixel-frame">
            <h2 className="section-title">MY POINTS</h2>
            <p>STATUS: MY POINTS: {state.points.toLocaleString()} pts</p>
            <div className="progress-bar"><div className="progress-inner" style={{ width: `${progress}%` }} /></div>
            <p>{progress}% ({300 - (state.points % 300)} pts Left)</p>
            <button className="pixel-btn" onClick={() => void driveSync.uploadRewardQueue([])}>
              {driveSync.isConnected() ? "드라이브 연결됨" : "드라이브 미연결"}
            </button>
          </article>
        </section>
      </main>

      <footer className="panel chat-panel pixel-frame">
        <div className="avatar-box">
          <div className="avatar-headline name-plate">
            <span>{state.soul.characterName}</span>
            <span className={`mood-badge mood-${characterMood}`}>{characterMood}</span>
          </div>
          <img src={tempCharacter} alt="Temporary planner character" className="avatar-image" />
        </div>
        <div className="dialog-shell">
          <div className="chat-box dialog-box pixel-frame">
            <p className="time">3:10 PM</p>
            <p className="dialog-line">{state.latestLine}</p>
          </div>
          <div className="input-shell">
            <div className="inline-form">
              <input className="pixel-input" placeholder="메시지를 입력하세요..." />
              <button className="pixel-btn">전송</button>
            </div>
          </div>
        </div>
      </footer>

      {showSettings && (
        <section className="modal">
          <div className="panel modal-box pixel-frame">
            <h2>SETTINGS</h2>
            <h3>Theme</h3>
            <button className="pixel-btn" onClick={() => setState((prev) => ({ ...prev, theme: prev.theme === "blue_navy" ? "dark_navy" : "blue_navy" }))}>
              테마 전환 ({state.theme})
            </button>
            <h3>Soul</h3>
            <input className="pixel-input" value={state.soul.characterName} onChange={(e) => setSoulName(e.target.value)} placeholder="캐릭터 이름" />
            <select className="pixel-input" value={state.soul.style} onChange={(e) => setState((prev) => ({ ...prev, soul: { ...prev.soul, style: e.target.value as typeof defaultSoulProfile.style } }))}>
              <option value="soft">soft</option>
              <option value="strict">strict</option>
              <option value="hot">hot</option>
            </select>
            <h3>AI Dialog</h3>
            <label><input type="checkbox" checked={useLlm} onChange={(e) => setUseLlm(e.target.checked)} /> LLM 어댑터 사용</label>
            <input className="pixel-input" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="API 키 (선택)" />
            <button className="pixel-btn" onClick={applyDialogSetting}>설정 저장</button>
          </div>
        </section>
      )}

      {showRewardModal && latestReward && (
        <section className="modal">
          <div className="panel modal-box reward-box pixel-frame">
            <h2>REWARD REVEAL</h2>
            <p>등급: {latestReward.tier.toUpperCase()}</p>
            <p>보상: {latestReward.name}</p>
            <p>{latestReward.message}</p>
            <div className="inline-form">
              <button className="pixel-btn" onClick={() => setShowRewardModal(false)}>보관</button>
              <button className="pixel-btn" onClick={() => setShowRewardModal(false)}>닫기</button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default App;
