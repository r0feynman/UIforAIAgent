import rows from "./verification/phase1.json";
import catalog from "./catalog.json";

export const passed = (row) => ["A", "B"].includes(row.grade);
export function matchesGrade(index, grade) {
  if (!grade) return true;
  if (index == null) return false;
  return grade === "open" ? !passed(rows[index]) : grade === rows[index].grade;
}
export function Grade({ index }) {
  return <em>Pro · {rows[index].grade}</em>;
}
export function ReviewFilter({ value, onChange, category, labels }) {
  const group = rows.filter(
    (r) => ["all", "saved"].includes(category) || r.cat === category,
  );
  const options = ["open", "A", "B", "C", "D", "미검증"];
  return (
    <div className="reviewFilter">
      <label>
        1단계{" "}
        <select
          aria-label="검증 등급"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">모든 등급</option>
          {options.map((g) => (
            <option key={g} value={g}>
              {g === "open" ? "미완료" : g} ·{" "}
              {group.filter((r) => matchesGrade(r.id, g)).length}
            </option>
          ))}
        </select>
      </label>
      <details>
        <summary>
          Pro 검증 현황 · B 이상 {group.filter(passed).length}/{group.length}
        </summary>
        <table>
          <caption>1단계 통과 및 정밀 승인 수</caption>
          <thead>
            <tr>
              {["유형", "전체", "A", "B", "C", "D", "미검증", "정밀 승인"].map(
                (x) => (
                  <th key={x}>{x}</th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {[
              "screens",
              "components",
              "blocks",
              "illustrations",
              "motion",
              "all",
            ].map((cat) => {
              const set = rows.filter((r) => cat === "all" || r.cat === cat);
              return (
                <tr key={cat}>
                  <th>{labels[cat]}</th>
                  <td>{set.length}</td>
                  {options.slice(1).map((g) => (
                    <td key={g}>{set.filter((r) => r.grade === g).length}</td>
                  ))}
                  <td>{set.filter((r) => r.approved).length}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </details>
    </div>
  );
}
export function Review({ index }) {
  const row = rows[index],
    name =
      "P" + String(index).padStart(3, "0") + "-" + catalog[index].key + ".json";
  return (
    <section className="reviewStatus">
      <strong>
        #{index} · 1단계 {row.grade} · 정밀 승인{" "}
        {row.approved ? "완료" : "대기"}
      </strong>
      <p>{row.remaining || "공개 미리보기와 비교 대기 중"}</p>
      {row.checkedAt && (
        <p>
          검사 시각{" "}
          {new Date(row.checkedAt).toLocaleString("ko-KR", {
            timeZone: "Asia/Seoul",
          })}{" "}
          KST · <code>{row.commit.slice(0, 8)}</code>
        </p>
      )}
      <a href={"planning/inventory/" + name} target="_blank" rel="noopener">
        상호작용 목록 ↗
      </a>
      {row.evidence && (
        <a href={row.evidence} target="_blank" rel="noopener">
          검증 근거 ↗
        </a>
      )}
      {row.reports?.map((report, j) => (
        <a key={report} href={report} target="_blank" rel="noopener">
          추가 검사 {j + 1} ↗
        </a>
      ))}
    </section>
  );
}
