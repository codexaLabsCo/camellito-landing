import { useLanguage } from '../context/LanguageContext.jsx'
import LegalDocument from './LegalDocument.jsx'

export default function TermsPage() {
  const { t } = useLanguage()
  return <LegalDocument doc={t.legal.terms} />
}
