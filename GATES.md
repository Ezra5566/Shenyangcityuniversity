# GATES.md — SYCU Portal Multi-Language & Stabilization

## Stability
- [ ] G1: Build passes cleanly with `npx next build --webpack`
  CHECK: `npx next build --webpack 2>&1 | grep -E "(error|Error)"` returns nothing
  EXPECT: No errors in build output
- [ ] G2: No TypeScript errors
  CHECK: `npx tsc --noEmit 2>&1 | grep error` returns nothing
  EXPECT: Zero TypeScript errors

## i18n Completeness
- [ ] G3: All 4 locale files (en, zh, fr, ar) have consistent top-level keys
  CHECK: `node -e "const en=Object.keys(require('./src/messages/en.json')); const zh=Object.keys(require('./src/messages/zh.json')); const fr=Object.keys(require('./src/messages/fr.json')); const ar=Object.keys(require('./src/messages/ar.json')); const missing= {zh:en.filter(k=>!zh.includes(k)), fr:en.filter(k=>!fr.includes(k)), ar:en.filter(k=>!ar.includes(k))}; console.log(JSON.stringify(missing))"` returns empty
  EXPECT: `{"zh":[],"fr":[],"ar":[]}`
- [ ] G4: All faculties in en.json exist in zh, fr, ar
  CHECK: Compare faculty keys across all locales
  EXPECT: All 7 faculties present in all locales
- [ ] G5: All programs in en.json faculties exist in zh, fr, ar
  CHECK: Compare program slugs across all locales
  EXPECT: Identical program slugs across all locales

## Program Coverage
- [ ] G6: Programs page lists all official programs (52+)
  CHECK: Count unique programs across all faculties in en.json
  EXPECT: >= 52 programs
- [ ] G7: New programs added: financial management, communication studies, film production, popular dance, art and technology
  CHECK: These slugs exist: fm, communication, filmmaking, popdance, arttech
  EXPECT: All 5 present in en.json faculties
- [ ] G8: At least 5 programs have detailed courseDetails entries
  CHECK: Count keys under `en.json > programs > courseDetails`
  EXPECT: >= 5

## Admissions & Scholarships
- [ ] G9: Scholarship data in admissions page is translatable (in i18n, not hardcoded)
  CHECK: admissions page uses t() for scholarship tiers
  EXPECT: No hardcoded scholarship amounts in component
- [ ] G10: Fee structure data is translatable
  CHECK: Fee items are in translations
  EXPECT: Fee items accessible via t()

## Homepage
- [ ] G11: Homepage has no hardcoded English strings
  CHECK: `grep -n "Why Shenyang\|Campus Gallery\|Featured Programs\|Start Your Journey\|Your Global Future" src/app/[locale]/page.tsx` returns nothing
  EXPECT: Zero hardcoded section titles

## Language Courses
- [ ] G12: Chinese Language program page exists or is accessible
  CHECK: A page or section for Chinese language/international education programs exists
  EXPECT: At least one Chinese language program listed with details

## Final
- [ ] G13: Build passes after all changes
  CHECK: `npx next build --webpack 2>&1 | tail -5`
  EXPECT: "Build completed" or success message
