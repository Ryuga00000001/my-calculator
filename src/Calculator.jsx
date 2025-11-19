import { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
    const [expr, setExpr] = useState("");
    const [result, setResult] = useState("0");

    function sanitizeExpression(raw) {
        return raw.replace(/[^0-9+\-*/%.]/g, "");
    }

    function formatResult(val) {
        if (!isFinite(val)) return "Không hợp lệ";
        const s = String(val);
        if (s.length <= 12) return s;
        return Number(val).toExponential(6);
    }

    function calculate() {
        if (!expr) return;
        const safe = sanitizeExpression(expr);
        const safePerc = safe.replace(/(\d+(\.\d+)?)%/g, "($1/100)");
        try {
            const res = Function(`'use strict'; return (${safePerc})`)();
            setResult(formatResult(res));
        } catch {
            setResult("Lỗi");
        }
    }

    function append(value) {
        const isOp = /[+\-*/%]/.test(value);
        const last = expr.slice(-1);
        if (isOp && /[+\-*/%]/.test(last)) {
            if (value === "-" && last !== "-") setExpr(expr + value);
            else setExpr(expr.slice(0, -1) + value);
        } else {
            setExpr(expr + value);
        }
    }

    function clearAll() {
        setExpr("");
        setResult("0");
    }

    function backspace() {
        setExpr(expr.slice(0, -1));
    }

    return (
        <div className="calc">
            <div className="header">
                <div className="dot red"></div>
                <div className="dot yellow"></div>
                <div className="dot green"></div>
                <div className="title">Máy tính</div>
            </div>

            <div className="display">
                <div className="expr">{expr}</div>
                <div className="result">{result}</div>
            </div>

            <div className="keys">
                <button className="danger" onClick={clearAll}>AC</button>
                <button className="op" onClick={backspace}>⌫</button>
                <button className="op" onClick={() => append("%")}>%</button>
                <button className="op" onClick={() => append("/")}>÷</button>

                {/* Các nút số */}
                {[7, 8, 9].map(n => <button key={n} onClick={() => append(n)}>{n}</button>)}
                <button className="op" onClick={() => append("*")}>×</button>

                {[4, 5, 6].map(n => <button key={n} onClick={() => append(n)}>{n}</button>)}
                <button className="op" onClick={() => append("-")}>−</button>

                {[1, 2, 3].map(n => <button key={n} onClick={() => append(n)}>{n}</button>)}
                <button className="op" onClick={() => append("+")}>+</button>

                <button className="wide" onClick={() => append("0")}>0</button>
                <button onClick={() => append(".")}>.</button>
                <button className="accent" onClick={calculate}>=</button>
            </div>
        </div>
    );
}
