"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Palette, RotateCcw } from "lucide-react"
import { useTheme } from "next-themes"

interface ColorPalette {
  primary: string
  accent: string
  background: string
  foreground: string
}

const defaultPalettes: { name: string; colors: ColorPalette }[] = [
  {
    name: "Ocean Blue",
    colors: {
      primary: "oklch(0.6 0.2 195)",
      accent: "oklch(0.65 0.2 180)",
      background: "oklch(0.1 0.02 190)",
      foreground: "oklch(0.98 0 0)",
    },
  },
  {
    name: "Forest Green",
    colors: {
      primary: "oklch(0.55 0.18 145)",
      accent: "oklch(0.6 0.19 160)",
      background: "oklch(0.1 0.02 145)",
      foreground: "oklch(0.98 0 0)",
    },
  },
  {
    name: "Royal Purple",
    colors: {
      primary: "oklch(0.6 0.2 285)",
      accent: "oklch(0.65 0.2 310)",
      background: "oklch(0.1 0.02 285)",
      foreground: "oklch(0.98 0 0)",
    },
  },
  {
    name: "Sunset Orange",
    colors: {
      primary: "oklch(0.65 0.2 35)",
      accent: "oklch(0.68 0.2 50)",
      background: "oklch(0.1 0.02 35)",
      foreground: "oklch(0.98 0 0)",
    },
  },
  {
    name: "Rose Pink",
    colors: {
      primary: "oklch(0.65 0.2 345)",
      accent: "oklch(0.68 0.18 15)",
      background: "oklch(0.1 0.02 345)",
      foreground: "oklch(0.98 0 0)",
    },
  },
]

const lightModePalettes: { name: string; colors: ColorPalette }[] = [
  {
    name: "Ocean Blue",
    colors: {
      primary: "oklch(0.6 0.2 195)",
      accent: "oklch(0.65 0.2 180)",
      background: "oklch(0.98 0.01 180)",
      foreground: "oklch(0.12 0.01 180)",
    },
  },
  {
    name: "Forest Green",
    colors: {
      primary: "oklch(0.5 0.18 145)",
      accent: "oklch(0.55 0.19 160)",
      background: "oklch(0.98 0.01 145)",
      foreground: "oklch(0.12 0.01 145)",
    },
  },
  {
    name: "Royal Purple",
    colors: {
      primary: "oklch(0.55 0.2 285)",
      accent: "oklch(0.6 0.2 310)",
      background: "oklch(0.98 0.01 285)",
      foreground: "oklch(0.12 0.01 285)",
    },
  },
  {
    name: "Sunset Orange",
    colors: {
      primary: "oklch(0.6 0.2 35)",
      accent: "oklch(0.63 0.2 50)",
      background: "oklch(0.98 0.01 35)",
      foreground: "oklch(0.12 0.01 35)",
    },
  },
  {
    name: "Rose Pink",
    colors: {
      primary: "oklch(0.6 0.2 345)",
      accent: "oklch(0.63 0.18 15)",
      background: "oklch(0.98 0.01 345)",
      foreground: "oklch(0.12 0.01 345)",
    },
  },
]

export function ColorPaletteCustomizer() {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [selectedPalette, setSelectedPalette] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
    // Load saved palette from localStorage
    const saved = localStorage.getItem("hope-portfolio-color-palette")
    if (saved) {
      setSelectedPalette(saved)
    }
  }, [])

  const applyPalette = (palette: ColorPalette, paletteName: string) => {
    const root = document.documentElement

    if (resolvedTheme === "dark") {
      root.style.setProperty("--color-primary", palette.primary)
      root.style.setProperty("--color-accent", palette.accent)
      root.style.setProperty("--color-background", palette.background)
      root.style.setProperty("--color-foreground", palette.foreground)
      root.style.setProperty("--color-ring", palette.primary)
      root.style.setProperty("--color-sidebar-primary", palette.primary)
      root.style.setProperty("--color-sidebar-ring", palette.primary)
    } else {
      root.style.setProperty("--color-primary", palette.primary)
      root.style.setProperty("--color-accent", palette.accent)
      root.style.setProperty("--color-background", palette.background)
      root.style.setProperty("--color-foreground", palette.foreground)
      root.style.setProperty("--color-ring", palette.primary)
      root.style.setProperty("--color-sidebar-primary", palette.primary)
      root.style.setProperty("--color-sidebar-ring", palette.primary)
    }

    setSelectedPalette(paletteName)
    localStorage.setItem("hope-portfolio-color-palette", paletteName)
  }

  const resetToDefault = () => {
    const root = document.documentElement
    // Remove custom properties to revert to CSS defaults
    root.style.removeProperty("--color-primary")
    root.style.removeProperty("--color-accent")
    root.style.removeProperty("--color-background")
    root.style.removeProperty("--color-foreground")
    root.style.removeProperty("--color-ring")
    root.style.removeProperty("--color-sidebar-primary")
    root.style.removeProperty("--color-sidebar-ring")

    setSelectedPalette(null)
    localStorage.removeItem("hope-portfolio-color-palette")
  }

  // Apply saved palette on mount
  useEffect(() => {
    if (mounted && selectedPalette) {
      const palettes = resolvedTheme === "dark" ? defaultPalettes : lightModePalettes
      const palette = palettes.find((p) => p.name === selectedPalette)
      if (palette) {
        applyPalette(palette.colors, palette.name)
      }
    }
  }, [mounted, resolvedTheme])

  if (!mounted) return null

  const currentPalettes = resolvedTheme === "dark" ? defaultPalettes : lightModePalettes

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Customize color palette">
          <Palette className="h-5 w-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Color Palette</DialogTitle>
          <DialogDescription>Choose a color theme for your portfolio</DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="grid grid-cols-1 gap-3">
            {currentPalettes.map((palette) => (
              <button
                key={palette.name}
                onClick={() => applyPalette(palette.colors, palette.name)}
                className={`flex items-center gap-3 p-3 rounded-lg border-2 transition-all hover:border-primary ${
                  selectedPalette === palette.name ? "border-primary bg-primary/10" : "border-border"
                }`}
              >
                <div className="flex gap-1">
                  <div className="w-8 h-8 rounded" style={{ background: palette.colors.primary }} title="Primary" />
                  <div className="w-8 h-8 rounded" style={{ background: palette.colors.accent }} title="Accent" />
                </div>
                <span className="font-medium">{palette.name}</span>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t">
            <Button
              onClick={resetToDefault}
              variant="outline"
              className="w-full bg-transparent"
              disabled={!selectedPalette}
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Default
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
