import React, { useState } from "react";
import styles from "./CodeEditor.module.css";

export interface CodeEditorProps {
  code: string;
  language?: "tsx" | "bash" | "css" | "json";
  filename?: string;
  breadcrumb?: string;
  showLineNumbers?: boolean;
  showStatusBar?: boolean;
  className?: string;
}

interface Token {
  text: string;
  type:
    | "control"
    | "decl"
    | "tag"
    | "component"
    | "tag-bracket"
    | "prop"
    | "string"
    | "number"
    | "boolean"
    | "comment"
    | "bracket-gold"
    | "bracket-purp"
    | "bracket-blue"
    | "operator"
    | "punct"
    | "cmd"
    | "text";
}

function tokenizeCode(code: string, language: "tsx" | "bash" | "css" | "json" = "tsx"): Token[][] {
  const lines = code.trimEnd().split("\n");
  let inBlockComment = false;
  let inTagHeader = false;
  let tagDepth = 0;

  return lines.map((line) => {
    const tokens: Token[] = [];
    let i = 0;
    const n = line.length;

    // Bash Tokenizer
    if (language === "bash") {
      while (i < n) {
        if (line[i] === "#") {
          tokens.push({ text: line.slice(i), type: "comment" });
          break;
        }
        if (/\s/.test(line[i])) {
          let ws = "";
          while (i < n && /\s/.test(line[i])) ws += line[i++];
          tokens.push({ text: ws, type: "text" });
          continue;
        }
        let word = "";
        while (i < n && !/\s/.test(line[i])) word += line[i++];

        if (["pnpm", "npm", "yarn", "npx", "bun", "git", "cd", "mkdir", "echo"].includes(word)) {
          tokens.push({ text: word, type: "cmd" });
        } else if (["add", "install", "run", "build", "dev", "preview", "test"].includes(word)) {
          tokens.push({ text: word, type: "prop" });
        } else if (word.startsWith("-")) {
          tokens.push({ text: word, type: "number" });
        } else if (word.startsWith("@") || word.includes("/")) {
          tokens.push({ text: word, type: "string" });
        } else {
          tokens.push({ text: word, type: "text" });
        }
      }
      return tokens;
    }

    // TSX Tokenizer
    while (i < n) {
      const ch = line[i];

      // Multi-line block comments
      if (inBlockComment) {
        const endIdx = line.indexOf("*/", i);
        if (endIdx !== -1) {
          tokens.push({ text: line.slice(i, endIdx + 2), type: "comment" });
          i = endIdx + 2;
          inBlockComment = false;
          continue;
        } else {
          tokens.push({ text: line.slice(i), type: "comment" });
          break;
        }
      }

      // Whitespace
      if (/\s/.test(ch)) {
        let ws = "";
        while (i < n && /\s/.test(line[i])) ws += line[i++];
        tokens.push({ text: ws, type: "text" });
        continue;
      }

      // Single line comments
      if (ch === "/" && line[i + 1] === "/") {
        tokens.push({ text: line.slice(i), type: "comment" });
        break;
      }

      // Block comments
      if (ch === "/" && line[i + 1] === "*") {
        const endIdx = line.indexOf("*/", i + 2);
        if (endIdx !== -1) {
          tokens.push({ text: line.slice(i, endIdx + 2), type: "comment" });
          i = endIdx + 2;
          continue;
        } else {
          tokens.push({ text: line.slice(i), type: "comment" });
          inBlockComment = true;
          break;
        }
      }

      // JSX comments {/* ... */}
      if (line.slice(i, i + 3) === "{/*") {
        const endIdx = line.indexOf("*/}", i + 3);
        if (endIdx !== -1) {
          tokens.push({ text: line.slice(i, endIdx + 3), type: "comment" });
          i = endIdx + 3;
          continue;
        } else {
          tokens.push({ text: line.slice(i), type: "comment" });
          break;
        }
      }

      // Hash comment (e.g. # in shell or doc)
      if (ch === "#") {
        tokens.push({ text: line.slice(i), type: "comment" });
        break;
      }

      // String literals ("...", '...')
      if (ch === '"' || ch === "'") {
        const quote = ch;
        let str = quote;
        i++;
        while (i < n) {
          if (line[i] === "\\" && i + 1 < n) {
            str += line[i] + line[i + 1];
            i += 2;
            continue;
          }
          str += line[i];
          if (line[i] === quote) {
            i++;
            break;
          }
          i++;
        }
        tokens.push({ text: str, type: "string" });
        continue;
      }

      // Template string `...`
      if (ch === "`") {
        let str = "`";
        i++;
        while (i < n) {
          if (line[i] === "\\" && i + 1 < n) {
            str += line[i] + line[i + 1];
            i += 2;
            continue;
          }
          str += line[i];
          if (line[i] === "`") {
            i++;
            break;
          }
          i++;
        }
        tokens.push({ text: str, type: "string" });
        continue;
      }

      // JSX Closing tag: </TagName>
      if (ch === "<" && line[i + 1] === "/") {
        tokens.push({ text: "</", type: "tag-bracket" });
        i += 2;
        let tagName = "";
        while (i < n && /[a-zA-Z0-9_]/.test(line[i])) {
          tagName += line[i++];
        }
        if (tagName) {
          const isComp = /^[A-Z]/.test(tagName);
          tokens.push({ text: tagName, type: isComp ? "component" : "tag" });
        }
        tagDepth = Math.max(0, tagDepth - 1);
        inTagHeader = false;
        continue;
      }

      // JSX Opening tag: <TagName or <div
      if (ch === "<" && /[a-zA-Z]/.test(line[i + 1] || "")) {
        tokens.push({ text: "<", type: "tag-bracket" });
        i++;
        let tagName = "";
        while (i < n && /[a-zA-Z0-9_]/.test(line[i])) {
          tagName += line[i++];
        }
        if (tagName) {
          const isComp = /^[A-Z]/.test(tagName);
          tokens.push({ text: tagName, type: isComp ? "component" : "tag" });
        }
        inTagHeader = true;
        continue;
      }

      // JSX Self closing />
      if (ch === "/" && line[i + 1] === ">") {
        tokens.push({ text: "/>", type: "tag-bracket" });
        i += 2;
        inTagHeader = false;
        continue;
      }

      // Tag close >
      if (ch === ">") {
        tokens.push({ text: ">", type: "tag-bracket" });
        i++;
        if (inTagHeader) {
          tagDepth++;
          inTagHeader = false;
        }
        continue;
      }

      // If in Tag header: parse attributes
      if (inTagHeader) {
        if (ch === "=") {
          tokens.push({ text: "=", type: "operator" });
          i++;
          continue;
        }
        if (ch === "{" || ch === "}") {
          tokens.push({ text: ch, type: "bracket-gold" });
          i++;
          continue;
        }
        if (/[a-zA-Z0-9_-]/.test(ch)) {
          let attr = "";
          while (i < n && /[a-zA-Z0-9_-]/.test(line[i])) attr += line[i++];
          tokens.push({ text: attr, type: "prop" });
          continue;
        }
      }

      // Inside JSX text children
      if (tagDepth > 0 && !inTagHeader && ch !== "{" && ch !== "<") {
        let textContent = "";
        while (i < n && line[i] !== "<" && line[i] !== "{") {
          textContent += line[i++];
        }
        if (textContent) {
          tokens.push({ text: textContent, type: "text" });
        }
        continue;
      }

      // Brackets
      if (ch === "{" || ch === "}") {
        tokens.push({ text: ch, type: "bracket-gold" });
        i++;
        continue;
      }
      if (ch === "(" || ch === ")") {
        tokens.push({ text: ch, type: "bracket-purp" });
        i++;
        continue;
      }
      if (ch === "[" || ch === "]") {
        tokens.push({ text: ch, type: "bracket-blue" });
        i++;
        continue;
      }

      // Punctuation & Operators
      if (ch === ";" || ch === "," || ch === ":") {
        tokens.push({ text: ch, type: "punct" });
        i++;
        continue;
      }
      if (ch === "=" || ch === "+" || ch === "!" || ch === "?" || ch === "&" || ch === "|") {
        tokens.push({ text: ch, type: "operator" });
        i++;
        continue;
      }

      // Words & Identifiers
      if (/[a-zA-Z0-9_$]/.test(ch)) {
        let word = "";
        while (i < n && /[a-zA-Z0-9_$]/.test(line[i])) word += line[i++];

        if (/^\d+$/.test(word)) {
          tokens.push({ text: word, type: "number" });
          continue;
        }

        if (["import", "export", "from", "return", "default", "as", "if", "else", "switch", "case"].includes(word)) {
          tokens.push({ text: word, type: "control" });
          continue;
        }

        if (["const", "let", "var", "function", "type", "interface", "class", "extends"].includes(word)) {
          tokens.push({ text: word, type: "decl" });
          continue;
        }

        if (["true", "false", "null", "undefined"].includes(word)) {
          tokens.push({ text: word, type: "boolean" });
          continue;
        }

        if (["string", "number", "boolean", "any", "void", "ReactNode"].includes(word)) {
          tokens.push({ text: word, type: "component" });
          continue;
        }

        if (/^[A-Z][a-zA-Z0-9]*$/.test(word)) {
          tokens.push({ text: word, type: "component" });
          continue;
        }

        // Check if next non-whitespace is '=' or recognized prop
        let nextNonWsIdx = i;
        while (nextNonWsIdx < n && /\s/.test(line[nextNonWsIdx])) nextNonWsIdx++;
        if (
          line[nextNonWsIdx] === "=" ||
          [
            "variant",
            "size",
            "isLoading",
            "disabled",
            "src",
            "alt",
            "shape",
            "status",
            "placement",
            "dot",
            "ping",
            "hoverable",
            "defaultValue",
            "type",
            "max",
          ].includes(word)
        ) {
          tokens.push({ text: word, type: "prop" });
          continue;
        }

        tokens.push({ text: word, type: "text" });
        continue;
      }

      tokens.push({ text: ch, type: "text" });
      i++;
    }

    return tokens;
  });
}

function getTokenClass(type: Token["type"]): string {
  switch (type) {
    case "control":
      return styles.tokControl;
    case "decl":
      return styles.tokDecl;
    case "tag":
      return styles.tokTag;
    case "component":
      return styles.tokComponent;
    case "tag-bracket":
      return styles.tokTagBracket;
    case "prop":
      return styles.tokProp;
    case "string":
      return styles.tokString;
    case "number":
      return styles.tokNumber;
    case "boolean":
      return styles.tokBoolean;
    case "comment":
      return styles.tokComment;
    case "bracket-gold":
      return styles.tokBracketGold;
    case "bracket-purp":
      return styles.tokBracketPurp;
    case "bracket-blue":
      return styles.tokBracketBlue;
    case "operator":
      return styles.tokOperator;
    case "punct":
      return styles.tokPunct;
    case "cmd":
      return styles.tokCmd;
    case "text":
    default:
      return styles.tokText;
  }
}

export function CodeEditor({
  code,
  language = "tsx",
  filename,
  breadcrumb,
  showLineNumbers = true,
  showStatusBar = true,
  className = "",
}: CodeEditorProps) {
  const [copied, setCopied] = useState(false);

  const defaultFilename = language === "bash" ? "terminal.sh" : "ComponentDemo.tsx";
  const displayFilename = filename || defaultFilename;
  const displayBreadcrumb = breadcrumb || `src > components > ${displayFilename}`;

  const tokenizedLines = tokenizeCode(code, language);
  const lineCount = tokenizedLines.length;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className={`${styles.editorContainer} ${className}`}>
      {/* VS Code Title Bar */}
      <div className={styles.titleBar}>
        <div className={styles.titleBarLeft}>
          {/* macOS window controls */}
          <div className={styles.windowDots}>
            <span className={`${styles.dot} ${styles.dotClose}`} />
            <span className={`${styles.dot} ${styles.dotMinimize}`} />
            <span className={`${styles.dot} ${styles.dotMaximize}`} />
          </div>

          {/* Active File Tab */}
          <div className={styles.activeTab}>
            <span className={styles.tabIcon}>
              {language === "bash" ? (
                // Terminal icon
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4ec9b0" strokeWidth="2.5">
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
              ) : (
                // TSX / React icon
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#61dafb" strokeWidth="2">
                  <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(30 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(90 12 12)" />
                  <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(150 12 12)" />
                  <circle cx="12" cy="12" r="2" fill="#61dafb" />
                </svg>
              )}
            </span>
            <span className={styles.tabTitle}>{displayFilename}</span>
            <button className={styles.tabCloseBtn} title="Close tab" aria-label="Close tab">
              ✕
            </button>
          </div>
        </div>

        {/* Action Controls */}
        <div className={styles.titleBarRight}>
          <span className={styles.langPill}>{language.toUpperCase()}</span>

          <button
            className={`${styles.copyButton} ${copied ? styles.copied : ""}`}
            onClick={handleCopy}
            title="Copy code to clipboard"
          >
            {copied ? (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Copied!</span>
              </>
            ) : (
              <>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Breadcrumb Path Bar */}
      <div className={styles.breadcrumbBar}>
        {displayBreadcrumb.split(" > ").map((crumb, idx, arr) => (
          <React.Fragment key={idx}>
            <span className={idx === arr.length - 1 ? styles.crumbActive : styles.crumbItem}>
              {crumb}
            </span>
            {idx < arr.length - 1 && <span className={styles.crumbSep}>›</span>}
          </React.Fragment>
        ))}
      </div>

      {/* Editor Body */}
      <div className={styles.editorBody}>
        {/* Line numbers gutter */}
        {showLineNumbers && (
          <div className={styles.gutter}>
            {tokenizedLines.map((_, idx) => (
              <span key={idx} className={styles.gutterNumber}>
                {idx + 1}
              </span>
            ))}
          </div>
        )}

        {/* Code Content */}
        <div className={styles.codeContent}>
          {tokenizedLines.map((lineTokens, lineIdx) => (
            <div key={lineIdx} className={styles.codeLine}>
              {lineTokens.length > 0 ? (
                lineTokens.map((token, tokIdx) => (
                  <span key={tokIdx} className={getTokenClass(token.type)}>
                    {token.text}
                  </span>
                ))
              ) : (
                <span>&nbsp;</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* VS Code Status Bar */}
      {showStatusBar && (
        <div className={styles.statusBar}>
          <div className={styles.statusLeft}>
            <span className={styles.branchItem}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="6" y1="3" x2="6" y2="15" />
                <circle cx="18" cy="6" r="3" />
                <circle cx="6" cy="18" r="3" />
                <path d="M18 9a9 9 0 0 1-9 9" />
              </svg>
              main*
            </span>
            <span className={styles.statusItem} title="No errors">
              ⊗ 0  ⚠ 0
            </span>
          </div>

          <div className={styles.statusRight}>
            <span className={styles.statusItem}>
              Ln {lineCount}, Col 1
            </span>
            <span className={styles.statusItem}>Spaces: 2</span>
            <span className={styles.statusItem}>UTF-8</span>
            <span className={styles.statusItem}>
              {language === "bash" ? "Shell Script" : "TypeScript JSX"}
            </span>
            <span className={styles.statusItem} title="Prettier Formatted" style={{ color: "#4ec9b0" }}>
              ✓ Prettier
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
export default CodeEditor;
