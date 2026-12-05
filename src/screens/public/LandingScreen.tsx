import React, { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SiteChrome } from '../../components/site/SiteChrome';
import { SiteCta } from '../../components/site/SiteCta';
import { LandingReveal } from '../../components/site/LandingReveal';
import {
  HeroVoiceMark,
  IconActions,
  IconEmail,
  IconHandset,
  IconMinutes,
  IconTranscript,
} from '../../components/site/LandingIcons';
import {
  SceneCallToMinutes,
  SceneEmailPack,
  SceneHeroDesk,
  SceneWorkspace,
} from '../../components/site/LandingScenes';
import { FittedScene } from '../../components/site/FittedScene';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { useAuth } from '../../contexts/AuthContext';
import { COLORS, FONT } from '../../constants/theme';
import { COMPANY, PRODUCT } from '../../constants/brand';
import { LEGAL } from '../../constants/legal';
import { GLASS } from '../../constants/glass';
import { webClass, webOnlyStyle } from '../../utils/webStyles';
import { useSiteViewport } from '../../hooks/useSiteViewport';

/**
 * Launch landing — sales page, not a template essay.
 * Purpose: operators who close on WhatsApp Business voice.
 * Tone: night desk, paper after the call. Grid: 12 / 8 / 4.
 * Viewports: 390×844, 768×1024, 1440×900.
 */

const palette = COLORS.dark;

const DISPLAY = webOnlyStyle({
  fontFamily: 'var(--vt-display)',
});

const LIQUID = webOnlyStyle({
  background: GLASS.fill.cardDark,
  backdropFilter: `blur(${GLASS.blur.webPx.card}px) saturate(${GLASS.saturate.web})`,
  WebkitBackdropFilter: `blur(${GLASS.blur.webPx.card}px) saturate(${GLASS.saturate.web})`,
  boxShadow: GLASS.shadow.card.web,
});

const STEPS = [
  {
    title: 'They call',
    body: 'The number they already save. WhatsApp Business voice — no new app for them.',
    Icon: IconHandset,
  },
  {
    title: 'You answer',
    body: 'Pick up in the Meeting Pro browser workspace. Stay on the line you already run.',
    Icon: IconMinutes,
  },
  {
    title: 'It is written',
    body: 'Hang up. WhatsApp transcribes. Meeting Pro keeps the record.',
    Icon: IconTranscript,
  },
  {
    title: 'You send the pack',
    body: 'Decisions, owners, due times, and the email — same afternoon.',
    Icon: IconEmail,
  },
];

const SPECS = [
  { title: 'Transcript', body: 'Every turn, timed. If it was said, it is here.', Icon: IconTranscript },
  { title: 'Minutes', body: 'Decisions on one page — not a blank notepad.', Icon: IconMinutes },
  { title: 'Actions', body: 'Owners and due times you can actually chase.', Icon: IconActions },
  { title: 'Email pack', body: 'Forward to the bank, landlord, or client.', Icon: IconEmail },
];

function IconWell({ children }: { children: ReactNode }) {
  return <View style={styles.iconWell}>{children}</View>;
}

export function LandingScreen() {
  const { phone, tablet, desktop } = useSiteViewport();
  const { isSignedIn } = useAuth();
  const cta = isSignedIn ? 'Open test workspace' : 'Sign in · TEST MODE';
  const markPx = phone ? 28 : tablet ? 34 : 38;

  useDocumentTitle(
    `${PRODUCT.name} — WhatsApp Business call minutes | ${COMPANY.name}`,
    'Meeting Pro by VILATECH turns WhatsApp Business calls into transcripts, minutes, decisions and follow-ups.'
  );

  const stageCard = (
    <View
      {...webClass('vt-stage-desk')}
      style={[styles.stage, !desktop && styles.stageFlow, LIQUID]}
      accessibilityLabel="Minutes after hang-up"
    >
      <View style={styles.stageTop}>
        <Text style={styles.stageLive}>After hang-up</Text>
        <Text style={styles.stageMeta}>Voice · TEST MODE</Text>
      </View>
      <Text style={[styles.stageTitle, phone && styles.stageTitlePhone, DISPLAY]}>
        Occupation Friday 11:00. CoC Thursday 09:00.
      </Text>
      <View style={styles.stageRule} />
      <View style={styles.stageRow}>
        <IconMinutes size={16} color="rgba(245,245,245,0.7)" label="" />
        <Text style={styles.stageItem}>Keys only after the meter photo</Text>
      </View>
      <View style={styles.stageRow}>
        <IconActions size={16} color="rgba(245,245,245,0.7)" label="" />
        <Text style={styles.stageItem}>Pack to Lesedi and the bank by 16:00</Text>
      </View>
      <View style={styles.stageRow}>
        <IconEmail size={16} color="rgba(245,245,245,0.7)" label="" />
        <Text style={styles.stageItem}>One email. Not a chat dump.</Text>
      </View>
    </View>
  );

  return (
    <SiteChrome active="home">
      <View {...webClass('vt-hero-grid')} style={[styles.hero, desktop && styles.split, phone && styles.heroPhone]}>
        <View {...webClass('vt-hero-copy')} style={styles.heroCopy}>
          <View {...webClass('vt-hero-lockup')} style={styles.heroLockup}>
            <View
              {...webClass('vt-hero-mark')}
              style={styles.heroMark}
              accessibilityElementsHidden
              importantForAccessibility="no-hide-descendants"
            >
              <HeroVoiceMark size={markPx} />
            </View>
            <Text
              accessibilityRole="header"
              {...({ accessibilityLevel: 1 } as object)}
              style={[styles.h1, tablet && styles.h1Tablet, phone && styles.h1Phone, DISPLAY]}
              {...webClass('vt-h1')}
            >
              {`The call ends.\nThe record stays.`}
            </Text>
          </View>
          <Text style={[styles.lede, phone && styles.ledePhone]} {...webClass('vt-lede')}>
            {PRODUCT.name} by {COMPANY.name} sits on the WhatsApp Business number they already
            save. When the line goes dead you still have the transcript, the decisions, and a pack
            you can send the same afternoon.
          </Text>
          <View style={styles.ctaRow}>
            <SiteCta label={cta} />
          </View>
          <Text style={styles.fine}>
            R{LEGAL.priceZar}/month after {LEGAL.freeCalls} free transcribed calls. TEST MODE until
            the WhatsApp account is live.
          </Text>
        </View>

        <View {...webClass('vt-hero-visual')} style={styles.heroVisual}>
          <FittedScene
            ratio={5 / 4}
            render={(w, h) => (
              <SceneHeroDesk
                width={w}
                height={h}
                label="Illustration of a night desk after a voice call: phone, minutes sheet, lamp. Original SVG, not a photograph."
              />
            )}
          />
          {desktop ? stageCard : null}
        </View>
      </View>
      {!desktop ? stageCard : null}

      <LandingReveal>
        <View style={[styles.statementBlock, phone && styles.statementBlockPhone]}>
          <Text
            style={[
              styles.statement,
              tablet && styles.statementTablet,
              phone && styles.statementPhone,
              DISPLAY,
            ]}
            {...webClass('vt-statement')}
          >
            Voice is how South African businesses close. Paper is how they lose it.
          </Text>
        </View>
      </LandingReveal>

      <View {...webClass('vt-section')} style={[styles.section, phone && styles.sectionPhone]}>
        <Text
          accessibilityRole="header"
          {...({ accessibilityLevel: 2 } as object)}
          style={[styles.h2, phone && styles.h2Phone, DISPLAY]}
          {...webClass('vt-h2')}
        >
          Four beats. Same afternoon.
        </Text>
        <Text style={styles.bodyWide}>
          The client never leaves WhatsApp Business. You leave with a record.
        </Text>
        <View {...webClass('vt-how-grid')} style={[styles.howGrid, desktop && styles.split]}>
          <View {...webClass('vt-how-scene')} style={styles.sceneHold}>
            <FittedScene
              ratio={16 / 9}
              render={(w, h) => (
                <SceneCallToMinutes
                  width={w}
                  height={h}
                  label="Original illustration: handset and conversation bubble becoming a minutes sheet. Not a WhatsApp trademark logo."
                />
              )}
            />
          </View>
          <View {...webClass('vt-how-steps')} style={[styles.beatGrid, desktop && styles.beatGridDesk]}>
            {STEPS.map((s) => (
              <View key={s.title} {...webClass('vt-step')} style={[styles.step, desktop && styles.stepDesk]}>
                <IconWell>
                  <s.Icon size={20} color="#F4EFE6" label={s.title} />
                </IconWell>
                <Text style={styles.whyTitle}>{s.title}</Text>
                <Text style={styles.body}>{s.body}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View {...webClass('vt-section')} style={[styles.section, phone && styles.sectionPhone]}>
        <Text
          accessibilityRole="header"
          {...({ accessibilityLevel: 2 } as object)}
          style={[styles.h2, phone && styles.h2Phone, DISPLAY]}
          {...webClass('vt-h2')}
        >
          A workspace on the number they already save.
        </Text>
        <View {...webClass('vt-product-grid')} style={[styles.productGrid, desktop && styles.split]}>
          <View style={styles.sceneHold}>
            <FittedScene
              ratio={3 / 2}
              render={(w, h) => (
                <SceneWorkspace
                  width={w}
                  height={h}
                  label="Original illustration of the Meeting Pro workspace: transcript, minutes, and a draft email."
                />
              )}
            />
          </View>
          <View style={styles.productCopy}>
            <Text style={styles.bodyWide}>
              {PRODUCT.name} is minutes for WhatsApp Business calling — not another meeting bot.
              Answer in the browser, keep the conversation, send a pack the client can forward.
            </Text>
            <View {...webClass('vt-spec-list')} style={styles.specList}>
              {SPECS.map((p) => (
                <View key={p.title} style={styles.specRow}>
                  <p.Icon size={18} color="#F4EFE6" label="" />
                  <View style={styles.specCopy}>
                    <Text style={styles.helpTitle}>{p.title}</Text>
                    <Text style={styles.body}>{p.body}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </View>

      <View {...webClass('vt-section')} style={[styles.section, phone && styles.sectionPhone]}>
        <Text
          accessibilityRole="header"
          {...({ accessibilityLevel: 2 } as object)}
          style={[styles.h2, phone && styles.h2Phone, DISPLAY]}
          {...webClass('vt-h2')}
        >
          For desks whose CRM is a chat list.
        </Text>
        <View {...webClass('vt-who-grid')} style={[styles.whoGrid, desktop && styles.whoGridDesk]}>
          <View style={styles.whoCol}>
            <Text style={[styles.forTitle, phone && styles.forTitlePhone, DISPLAY]}>Property</Text>
            <Text style={styles.body}>
              Handovers, deposits, occupation dates that cannot live in someone’s head.
            </Text>
          </View>
          <View style={styles.whoCol}>
            <Text style={[styles.forTitle, phone && styles.forTitlePhone, DISPLAY]}>Agencies</Text>
            <Text style={styles.body}>Voice briefings that still need a pack the client can forward.</Text>
          </View>
          <View style={styles.whoCol}>
            <Text style={[styles.forTitle, phone && styles.forTitlePhone, DISPLAY]}>Owners</Text>
            <Text style={styles.body}>You cannot sit in every call. You still have to own what was agreed.</Text>
          </View>
        </View>
      </View>

      <View
        {...webClass('vt-pack-grid vt-section')}
        style={[styles.section, desktop && styles.split, phone && styles.sectionPhone]}
      >
        <View style={styles.heroCopy}>
          <Text
            accessibilityRole="header"
            {...({ accessibilityLevel: 2 } as object)}
            style={[styles.h2, phone && styles.h2Phone, DISPLAY]}
            {...webClass('vt-h2')}
          >
            The pack, not the chat dump.
          </Text>
          <Text style={styles.bodyWide}>
            Transcript, minutes, actions, email — one afternoon. The call can stay on WhatsApp
            Business. The record should not.
          </Text>
        </View>
        <View style={styles.sceneHold}>
          <FittedScene
            ratio={12 / 7}
            render={(w, h) => (
              <SceneEmailPack
                width={w}
                height={h}
                label="Original illustration of a minutes sheet becoming an email pack"
              />
            )}
          />
        </View>
      </View>

      <View style={styles.exampleSection}>
        <Text style={styles.exampleLead}>One sample from TEST MODE — not the product.</Text>
        <View style={[styles.example, LIQUID]} accessibilityLabel="Small Sandton test-call snippet">
          <View style={styles.exampleHead}>
            <IconHandset size={20} color="#F4EFE6" label="Test call" />
            <View style={{ flex: 1 }}>
              <Text style={styles.exampleKicker}>Khaya · unit 12B Sandton</Text>
              <Text style={styles.exampleTitle}>Handover call, 12 minutes</Text>
            </View>
          </View>
          <Text style={styles.snip}>
            <Text style={styles.snipWho}>Lesedi</Text>
            {'  '}Friday at eleven. I’ll WhatsApp you from downstairs.
          </Text>
          <Text style={styles.snipMore}>CoC Thursday 09:00 · keys Friday 11:00</Text>
          <SiteCta label="Open the full call in the test workspace" invert />
        </View>
      </View>

      <View {...webClass('vt-price-grid')} style={[styles.price, desktop && styles.split, phone && styles.pricePhone]}>
        <View style={styles.heroCopy}>
          <View style={styles.priceFigureRow}>
            <Text
              accessibilityRole="header"
              {...({ accessibilityLevel: 2 } as object)}
              style={[styles.priceFigure, phone && styles.priceFigurePhone, DISPLAY]}
              {...webClass('vt-price-figure')}
            >
              R{LEGAL.priceZar}
            </Text>
            <Text style={styles.priceUnit}>/ month</Text>
          </View>
          <Text style={styles.bodyWide}>
            {LEGAL.freeCalls} transcribed calls free, then R{LEGAL.priceZar} for up to{' '}
            {LEGAL.paidCallCap} calls or {LEGAL.paidMinuteCap} minutes. Paystack, ZAR.
          </Text>
        </View>
        <View style={styles.priceCta}>
          <SiteCta label={cta} />
          <Text style={styles.fine}>Everything on this site is TEST MODE.</Text>
        </View>
      </View>
    </SiteChrome>
  );
}

const styles = StyleSheet.create({
  split: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 36,
  },
  hero: {
    gap: 32,
    paddingTop: 12,
    paddingBottom: 40,
  },
  heroPhone: {
    gap: 20,
    paddingTop: 4,
    paddingBottom: 16,
  },
  heroCopy: { flex: 1, gap: 16, minWidth: 0 },
  heroLockup: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    minWidth: 0,
  },
  heroMark: {
    marginTop: 10,
    flexShrink: 0,
  },
  heroVisual: {
    flex: 1,
    minWidth: 0,
    position: 'relative',
  },
  h1: {
    color: palette.text,
    fontSize: 52,
    fontWeight: '500',
    letterSpacing: -1.6,
    lineHeight: 56,
    flex: 1,
    minWidth: 0,
    maxWidth: 520,
  },
  h1Tablet: { fontSize: 40, lineHeight: 44, letterSpacing: -1.1 },
  h1Phone: { fontSize: 32, lineHeight: 36, letterSpacing: -0.9 },
  h2: {
    color: palette.text,
    fontSize: 32,
    fontWeight: '500',
    letterSpacing: -0.7,
    lineHeight: 38,
    maxWidth: 640,
    marginBottom: 8,
  },
  h2Phone: { fontSize: 24, lineHeight: 30, letterSpacing: -0.4 },
  lede: {
    color: 'rgba(244,239,230,0.78)',
    fontSize: 18,
    lineHeight: 28,
    maxWidth: 520,
    fontWeight: '400',
  },
  ledePhone: { fontSize: 16, lineHeight: 25 },
  body: { color: palette.textSecondary, fontSize: 15, lineHeight: 24 },
  bodyWide: {
    color: palette.textSecondary,
    fontSize: 17,
    lineHeight: 27,
    maxWidth: 540,
    marginBottom: 16,
  },
  ctaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 4 },
  fine: { color: palette.textMuted, fontSize: FONT.sm, lineHeight: 20, maxWidth: 420 },
  iconWell: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(244,239,230,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(244,239,230,0.05)',
  },
  stage: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    gap: 8,
    padding: 18,
    borderWidth: 1,
    borderColor: GLASS.border.rim,
    borderRadius: 20,
  },
  stageFlow: {
    position: 'relative',
    left: 0,
    right: 0,
    bottom: 0,
    marginTop: 12,
  },
  stageTop: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' },
  stageLive: {
    color: '#B8E0C4',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  stageMeta: { color: palette.textMuted, fontSize: 12, letterSpacing: 0.2 },
  stageTitle: {
    color: palette.text,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '500',
    letterSpacing: -0.3,
  },
  stageTitlePhone: { fontSize: 17, lineHeight: 23 },
  stageRule: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255,255,255,0.14)',
    marginVertical: 4,
  },
  stageRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stageItem: { color: palette.textSecondary, fontSize: 14, lineHeight: 20, flex: 1 },
  statementBlock: {
    paddingVertical: 64,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(244,239,230,0.12)',
  },
  statementBlockPhone: { paddingVertical: 36 },
  statement: {
    color: palette.text,
    fontSize: 36,
    lineHeight: 44,
    letterSpacing: -0.7,
    fontWeight: '500',
    maxWidth: 820,
  },
  statementTablet: { fontSize: 28, lineHeight: 36 },
  statementPhone: { fontSize: 22, lineHeight: 28, letterSpacing: -0.3 },
  section: {
    paddingTop: 80,
    paddingBottom: 8,
    gap: 8,
  },
  sectionPhone: { paddingTop: 48 },
  howGrid: { gap: 28, marginTop: 8 },
  sceneHold: { flex: 1, minWidth: 0 },
  beatGrid: { gap: 20, minWidth: 0, flex: 1 },
  beatGridDesk: { flexDirection: 'row', flexWrap: 'wrap' },
  step: { gap: 8, minWidth: 0 },
  stepDesk: { width: '47%', flexGrow: 1 },
  whyTitle: { color: palette.text, fontSize: 17, fontWeight: '600', lineHeight: 22, letterSpacing: -0.2 },
  productGrid: { gap: 28, marginTop: 8 },
  productCopy: { flex: 1, gap: 8, minWidth: 0 },
  specList: { gap: 0 },
  specRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 14,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(244,239,230,0.12)',
  },
  specCopy: { flex: 1, gap: 4, minWidth: 0 },
  helpTitle: { color: palette.text, fontSize: 16, fontWeight: '600' },
  whoGrid: { gap: 24, marginTop: 16 },
  whoGridDesk: { flexDirection: 'row', alignItems: 'flex-start' },
  whoCol: { gap: 8, minWidth: 0, flex: 1 },
  forTitle: { color: palette.text, fontSize: 26, fontWeight: '500', letterSpacing: -0.5, lineHeight: 30 },
  forTitlePhone: { fontSize: 22, lineHeight: 26 },
  exampleSection: { paddingTop: 64, maxWidth: 480, width: '100%' },
  exampleLead: {
    color: palette.textMuted,
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 12,
  },
  example: {
    gap: 10,
    padding: 20,
    borderWidth: 1,
    borderColor: GLASS.border.rim,
    borderRadius: 20,
  },
  exampleHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  exampleKicker: {
    color: palette.textMuted,
    fontSize: 13,
    letterSpacing: 0.2,
  },
  exampleTitle: { color: palette.text, fontSize: 18, fontWeight: '600', letterSpacing: -0.3 },
  snip: { color: palette.textSecondary, fontSize: 15, lineHeight: 24 },
  snipWho: { color: palette.text, fontWeight: '700' },
  snipMore: { color: palette.textMuted, fontSize: FONT.sm, marginVertical: 4 },
  price: {
    gap: 28,
    paddingTop: 80,
    paddingBottom: 24,
  },
  pricePhone: { paddingTop: 48, gap: 16 },
  priceFigureRow: { flexDirection: 'row', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' },
  priceFigure: {
    color: palette.text,
    fontSize: 72,
    fontWeight: '500',
    letterSpacing: -2,
    lineHeight: 76,
  },
  priceFigurePhone: { fontSize: 48, lineHeight: 52, letterSpacing: -1.2 },
  priceUnit: {
    fontSize: 22,
    color: palette.textSecondary,
    fontWeight: '400',
    letterSpacing: 0.4,
    paddingBottom: 10,
  },
  priceCta: { flex: 0.7, gap: 12, minWidth: 0, justifyContent: 'center' },
});
