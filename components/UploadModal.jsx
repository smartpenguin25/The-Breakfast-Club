"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { FOOD_DB } from "@/lib/foodData";
import { analyze, dishToResult } from "@/lib/gemini";
import { dayKey, addDays, computeStreakEndingOn, BASE_POINTS } from "@/lib/points";

export default function UploadModal({ days, onClose, onFinish }) {
  const already = !!days[dayKey()];
  const [step, setStep] = useState(already ? "done" : "drop");
  const [imgUrl, setImgUrl] = useState(null);
  const [result, setResult] = useState(null);
  const [barW, setBarW] = useState(0);
  const [drag, setDrag] = useState(false);
  const fileRef = useRef(null);

  const handleFile = useCallback(async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const url = reader.result;
      setImgUrl(url);
      setStep("analyzing");
      const r = await analyze(url);
      setResult(r);
      setStep("result");
    };
    reader.readAsDataURL(file);
  }, []);

  useEffect(() => {
    if (step === "result" && result) { setBarW(0); const t = setTimeout(() => setBarW(result.balanced), 120); return () => clearTimeout(t); }
  }, [step, result]);

  // light client-side preview (server computes the authoritative amount incl. the global first-of-day bonus)
  const yest = dayKey(addDays(new Date(), -1));
  const prior = days[yest] ? computeStreakEndingOn({ days }, yest) : 0;
  const streakDay = prior + 1;
  const base = BASE_POINTS * streakDay;

  const onPickDish = (id) => {
    const f = FOOD_DB.find((x) => x.id === id);
    setResult(dishToResult(f, 99, true));
  };

  return (
    <div className="modal-veil" onClick={(e) => { if (e.target.classList.contains("modal-veil")) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal-head">
          <h3>📸 Today&apos;s breakfast</h3>
          <button className="modal-x" onClick={onClose} aria-label="close">×</button>
        </div>

        <div className="modal-body">
          {step === "done" && (
            <div className="analyzing">
              <div style={{ fontSize: 46 }}>✅</div>
              <p>You&apos;ve already logged breakfast today!</p>
              <p style={{ fontWeight: 400, color: "#6b655f" }}>Come back tomorrow to keep the streak alive. 🔥</p>
            </div>
          )}

          {step === "drop" && (
            <div
              className={"dropzone" + (drag ? " drag" : "")}
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); }}
            >
              <img src="/icons/eggs.png" className="dz-ico" alt="" />
              <p>Drop your plate here</p>
              <small>or click to choose a photo · JPG / PNG</small>
              <input ref={fileRef} type="file" accept="image/*" capture="environment" hidden
                onChange={(e) => { if (e.target.files[0]) handleFile(e.target.files[0]); e.target.value = ""; }} />
            </div>
          )}

          {step === "analyzing" && (
            <>
              <div className="preview-wrap"><img src={imgUrl} alt="your breakfast" /></div>
              <div className="analyzing">
                <div className="dots">• • • •</div>
                <p>Chef AI is tasting your plate…</p>
              </div>
            </>
          )}

          {step === "result" && result && (
            <>
              <div className="preview-wrap"><img src={imgUrl} alt="your breakfast" /></div>
              <div className="analysis">
                <div className="ai-bubble">
                  <div className="ai-row">
                    <span className="ai-av"><img src="/icons/cerealbowl.png" alt="" /></span>
                    <div className="ai-name">Chef AI <span>{result.source}</span></div>
                  </div>
                  <div className="ai-msg">{result.opener}</div>
                  <div className="ai-dish">{result.dish} <span className="conf">· {result.confidence}% sure</span></div>

                  <div className="macros">
                    <div className="macro macro--p"><div className="m-val">{result.protein}g</div><div className="m-lab">Protein</div></div>
                    <div className="macro macro--c"><div className="m-val">{result.carbs}g</div><div className="m-lab">Carbs</div></div>
                    <div className="macro macro--f"><div className="m-val">{result.fat}g</div><div className="m-lab">Fat</div></div>
                    <div className="macro macro--fi"><div className="m-val">{result.fiber}g</div><div className="m-lab">Fiber</div></div>
                  </div>

                  <div className="balance">
                    <div className="b-top"><span>Balanced-breakfast score</span><span>{result.balanced}%</span></div>
                    <div className="bar"><i style={{ width: barW + "%" }} /></div>
                  </div>
                  <div className="ai-note">💡 {result.note} <span style={{ color: "#8a847d" }}>(~{result.calories} kcal)</span></div>

                  {result.correctable && (
                    <div className="dish-correct">
                      <label>Not quite right?</label>
                      <select value={FOOD_DB.find((f) => f.name === result.dish)?.id || ""} onChange={(e) => onPickDish(e.target.value)}>
                        {FOOD_DB.map((f) => <option key={f.id} value={f.id}>{f.name}</option>)}
                      </select>
                    </div>
                  )}
                </div>
                <div className="points-pop">
                  You&apos;ll earn <b>+{base} points</b>{" "}
                  <span style={{ fontWeight: 600, color: "#6b655f" }}>
                    (day-{streakDay} streak — plus {BASE_POINTS} if you&apos;re first today 🥇)
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="modal-foot">
          {step === "done" && <button className="btn btn--coral" onClick={onClose}>Got it</button>}
          {step === "drop" && <button className="btn btn--ghost" onClick={onClose}>Cancel</button>}
          {step === "result" && (
            <>
              <button className="btn btn--ghost" onClick={() => { setStep("drop"); setResult(null); setImgUrl(null); }}>↺ Retake</button>
              <button className="btn btn--coral" onClick={() => onFinish(result)}>Finish &amp; log ✓</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
