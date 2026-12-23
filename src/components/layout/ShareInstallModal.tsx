import React, { useMemo, useState } from 'react';
import {
  Check,
  CheckCircle,
  Copy,
  Download,
  QrCode,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';
import type { UiLanguage } from '../../../shared/types';
import { generateQrMatrix } from '../../lib/qrCode';

export const DEFAULT_APP_SHARE_URL = 'https://yongnyoun-sys.github.io/study-bible-app/';

export interface ShareInstallModalProps {
  open: boolean;
  lang: UiLanguage;
  canInstall: boolean;
  isInstalled: boolean;
  onTriggerInstall: () => Promise<boolean>;
  onClose: () => void;
}

function getShareUrl(): string {
  if (typeof window !== 'undefined' && window.location?.protocol === 'https:') {
    const clean = `${window.location.origin}${window.location.pathname}`;
    if (clean.length <= 104) return clean;
  }
  return DEFAULT_APP_SHARE_URL;
}

export const ShareInstallModal: React.FC<ShareInstallModalProps> = ({
  open,
  lang,
  canInstall,
  isInstalled,
  onTriggerInstall,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const [installing, setInstalling] = useState(false);

  const shareUrl = useMemo(() => getShareUrl(), []);
  const qr = useMemo(() => generateQrMatrix(shareUrl), [shareUrl]);

  if (!open) return null;

  const copyLink = async (customMessage?: string) => {
    let didCopy = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        didCopy = true;
      } catch {
        // Fall through to execCommand fallback on file:// or restricted origins
      }
    }
    if (!didCopy) {
      try {
        const ta = document.createElement('textarea');
        ta.value = shareUrl;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-9999px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        didCopy = false;
      }
    }
    if (didCopy) {
      setCopied(true);
      setShareFeedback(
        customMessage ||
          (lang === 'ko'
            ? '앱 링크가 복사되었습니다! 카카오톡이나 문자에 붙여넣기 하세요.'
            : 'App link copied! Paste into Messages, KakaoTalk, or WhatsApp.')
      );
      window.setTimeout(() => setCopied(false), 2500);
    } else {
      setShareFeedback(
        lang === 'ko'
          ? '아래 링크를 길게 눌러 복사해 주세요.'
          : 'Press and hold the link below to copy.'
      );
    }
  };

  const handleNativeShare = async () => {
    setShareFeedback(null);
    const title =
      lang === 'ko'
        ? '로고스 스터디 성경 (66권 전체 · 645장 찬송가 · 성경지도)'
        : 'Logos Heritage Study Bible (66 Books · 645 Korean Hymns · Bible Maps)';
    const text =
      lang === 'ko'
        ? '영한 대조 성경, 5대 클래식 주석, 새찬송가 645장(피아노/오르간 반주), 성경 지도가 모두 담긴 스터디 성경 앱입니다:'
        : 'Study Bible with full English & Korean Scripture, 5 classic scholars, 645 Korean hymns with piano/organ audio, and interactive Bible maps:';

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({ title, text, url: shareUrl });
        setShareFeedback(
          lang === 'ko' ? '가족에게 앱 링크를 보냈습니다!' : 'Shared successfully!'
        );
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }
    await copyLink(
      lang === 'ko'
        ? '링크가 복사되었습니다! 문자·카카오톡으로 바로 보내실 수 있습니다.'
        : 'Link copied! You can paste and send it right away.'
    );
  };

  const handleInstallClick = async () => {
    setInstalling(true);
    setShareFeedback(null);
    try {
      const accepted = await onTriggerInstall();
      if (accepted) {
        setShareFeedback(
          lang === 'ko'
            ? '홈 화면에 앱 설치가 시작되었습니다!'
            : 'App installation started — check your Home screen!'
        );
      }
    } finally {
      setInstalling(false);
    }
  };

  // Build crisp SVG rect path for QR modules with 4-module quiet zone
  const quiet = 4;
  const vbSize = qr.size + quiet * 2;
  const qrPathD = useMemo(() => {
    const parts: string[] = [];
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.modules[r][c]) {
          parts.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
        }
      }
    }
    return parts.join('');
  }, [qr]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg max-h-[90vh] bg-surface border border-border-strong rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-elevated/70 border-b border-border flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-burgundy text-white flex items-center justify-center shrink-0">
              <Smartphone size={18} />
            </div>
            <div className="min-w-0">
              <h2 className="font-serif font-semibold text-lg text-ink leading-tight truncate">
                {lang === 'ko' ? '앱 설치 및 가족 공유' : 'Install App & Share with Family'}
              </h2>
              <p className="text-xs text-ink-muted truncate">
                {lang === 'ko'
                  ? '스토어 앱처럼 설치하고 원탭으로 공유하세요'
                  : 'Install like a Store app & send to family in one tap'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-lg text-ink-muted hover:text-ink hover:bg-elevated shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-5">
          {shareFeedback && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
              <CheckCircle size={15} className="shrink-0" />
              <span>{shareFeedback}</span>
            </div>
          )}

          {/* Section 1: One-Tap Share with Family */}
          <div className="p-4 rounded-xl bg-canvas border border-border space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Share2 size={16} className="text-burgundy shrink-0" />
              <span>{lang === 'ko' ? '가족에게 원탭으로 보내기' : 'Send to Family in One Tap'}</span>
            </div>

            <button
              type="button"
              onClick={handleNativeShare}
              className="w-full h-11 px-4 rounded-xl bg-burgundy hover:bg-burgundy-hover text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
            >
              <Share2 size={17} />
              <span>
                {lang === 'ko'
                  ? '가족에게 앱 보내기 (문자 · 카톡 · Quick Share)'
                  : 'Share App (Send to Family)'}
              </span>
            </button>

            <div className="flex items-center gap-2">
              <div className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-surface border border-border text-xs font-mono text-ink-secondary truncate select-all">
                {shareUrl}
              </div>
              <button
                type="button"
                onClick={() => copyLink()}
                className="h-9 px-3 rounded-lg bg-elevated hover:bg-subtle border border-border-strong text-xs font-semibold text-ink flex items-center gap-1.5 shrink-0 transition-colors"
              >
                {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} className="text-burgundy" />}
                <span>
                  {copied
                    ? lang === 'ko'
                      ? '복사됨!'
                      : 'Copied!'
                    : lang === 'ko'
                    ? '앱 링크 복사'
                    : 'Copy App Link'}
                </span>
              </button>
            </div>
          </div>

          {/* Section 2: Scannable QR Code */}
          <div className="p-4 rounded-xl bg-canvas border border-border flex flex-col sm:flex-row items-center gap-4">
            <div className="p-2.5 rounded-xl bg-white border border-border-strong shadow-sm shrink-0">
              <svg
                role="img"
                aria-label={`QR code for ${shareUrl}`}
                data-qr-url={shareUrl}
                viewBox={`0 0 ${vbSize} ${vbSize}`}
                width={148}
                height={148}
                shapeRendering="crispEdges"
                className="block w-36 h-36"
              >
                <rect width={vbSize} height={vbSize} fill="#ffffff" />
                <path d={qrPathD} fill="#1b1410" />
              </svg>
            </div>
            <div className="space-y-1.5 text-center sm:text-left min-w-0">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold">
                <QrCode size={14} />
                <span>{lang === 'ko' ? '카메라 QR 스캔' : 'Scan with Phone Camera'}</span>
              </div>
              <h3 className="font-serif font-semibold text-base text-ink">
                {lang === 'ko' ? '휴대폰 카메라로 바로 열기' : 'Instant Open on Wife’s Phone'}
              </h3>
              <p className="text-xs text-ink-secondary leading-relaxed">
                {lang === 'ko'
                  ? '다른 휴대폰의 카메라를 이 QR 코드에 비추면 바로 로고스 스터디 성경 앱이 열리고 홈 화면에 설치할 수 있습니다.'
                  : 'Point any Samsung or iPhone camera at this QR code to open Logos Study Bible immediately and install it on the Home screen.'}
              </p>
            </div>
          </div>

          {/* Section 3: Install as Native-Like App on This Phone */}
          <div className="p-4 rounded-xl bg-canvas border border-border space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Download size={16} className="text-gold shrink-0" />
                <span>
                  {lang === 'ko' ? '이 폰에 앱으로 설치하기' : 'Install as App on This Phone'}
                </span>
              </div>
              {isInstalled && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold shrink-0">
                  <Check size={13} />
                  <span>{lang === 'ko' ? '앱으로 설치됨' : 'Installed as App'}</span>
                </span>
              )}
            </div>

            {isInstalled ? (
              <p className="text-xs text-ink-secondary leading-relaxed">
                {lang === 'ko'
                  ? '이미 홈 화면 앱(전체 화면 오프라인 지원)으로 실행 중입니다!'
                  : 'You are already running Logos Study Bible as an installed full-screen app with offline support!'}
              </p>
            ) : canInstall ? (
              <button
                type="button"
                disabled={installing}
                onClick={handleInstallClick}
                className="w-full h-11 px-4 rounded-xl bg-gold hover:opacity-90 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-opacity disabled:opacity-60"
              >
                <Download size={17} />
                <span>
                  {installing
                    ? lang === 'ko'
                      ? '설치 창 여는 중...'
                      : 'Opening Install Prompt...'
                    : lang === 'ko'
                    ? '이 폰에 앱으로 바로 설치 (홈 화면 아이콘)'
                    : 'Install as App on This Phone'}
                </span>
              </button>
            ) : (
              <div className="space-y-2 text-xs text-ink-secondary leading-relaxed">
                <div className="p-2.5 rounded-lg bg-surface border border-border">
                  <div className="font-semibold text-ink mb-0.5">
                    {lang === 'ko' ? 'Android Chrome (갤럭시 추천)' : 'Android Chrome (Samsung Galaxy)'}
                  </div>
                  <div>
                    {lang === 'ko'
                      ? '1. 우측 상단 ⋮ 메뉴 터치 → 2. "앱 설치" 또는 "홈 화면에 추가" 선택 → 설치 완료!'
                      : '1. Tap ⋮ (top-right menu) → 2. Tap "Install app" or "Add to Home screen" → Tap Install!'}
                  </div>
                </div>
                <div className="p-2.5 rounded-lg bg-surface border border-border">
                  <div className="font-semibold text-ink mb-0.5">
                    {lang === 'ko' ? '삼성 인터넷 (Samsung Internet)' : 'Samsung Internet Browser'}
                  </div>
                  <div>
                    {lang === 'ko'
                      ? '1. 우측 하단 ≡ 메뉴 터치 → 2. "현재 페이지 추가" → "홈 화면" 선택!'
                      : '1. Tap ≡ (bottom-right menu) → 2. Tap "Add page to" → "Home screen"!'}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-elevated/50 border-t border-border flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-burgundy hover:bg-burgundy-hover text-white text-sm font-semibold transition-colors"
          >
            {lang === 'ko' ? '닫기' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
