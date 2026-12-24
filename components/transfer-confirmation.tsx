import './transfer-confirmation.css';

export function TransferConfirmation(){
 return <div className="transfer-line">
  <label><input type="checkbox" name="transfer" value="agree" required/>개인정보 국외 이전 동의 (필수)</label>
  <a href="/privacy/transfer/" target="_blank" rel="noreferrer" aria-label="국외 이전 항목과 보관 기간 보기 (새 창)">내용 보기 ↗</a>
 </div>
}
