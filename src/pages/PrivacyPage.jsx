import { useLanguage } from '../context/LanguageContext.jsx'
import LegalDocument from './LegalDocument.jsx'

export default function PrivacyPage() {
  const { t } = useLanguage()
  return <LegalDocument doc={t.legal.privacy} />
}
