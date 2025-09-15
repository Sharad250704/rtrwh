"use client"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Globe } from "lucide-react"
import { getSupportedLanguages, type Language } from "@/lib/i18n"

interface LanguageSelectorProps {
  currentLanguage: Language
  onLanguageChange: (language: Language) => void
}

export function LanguageSelector({ currentLanguage, onLanguageChange }: LanguageSelectorProps) {
  const languages = getSupportedLanguages()
  const currentLang = languages.find((lang) => lang.code === currentLanguage)

  return (
    <Select value={currentLanguage} onValueChange={(value) => onLanguageChange(value as Language)}>
      <SelectTrigger className="w-auto min-w-[140px] bg-transparent border-border/50">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4" />
          <SelectValue>{currentLang?.nativeName || "English"}</SelectValue>
        </div>
      </SelectTrigger>
      <SelectContent>
        {languages.map((language) => (
          <SelectItem key={language.code} value={language.code}>
            <div className="flex items-center gap-2">
              <span className="font-medium">{language.nativeName}</span>
              <span className="text-muted-foreground text-sm">({language.name})</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
