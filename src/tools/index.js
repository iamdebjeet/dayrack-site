import CaseConverter from './text/CaseConverter'
import WordCounter from './text/WordCounter'
import TextDiff from './text/TextDiff'
import DuplicateRemover from './text/DuplicateRemover'
import SlugGenerator from './text/SlugGenerator'
import TypingSpeedTest from './text/TypingSpeedTest'

import JsonFormatter from './dev/JsonFormatter'
import Base64Tool from './dev/Base64Tool'
import UrlEncoder from './dev/UrlEncoder'
import UuidGenerator from './dev/UuidGenerator'
import HashGenerator from './dev/HashGenerator'
import TimestampConverter from './dev/TimestampConverter'
import CssGradientGenerator from './dev/CssGradientGenerator'
import BoxShadowGenerator from './dev/BoxShadowGenerator'
import GitignoreGenerator from './dev/GitignoreGenerator'
import ReadmeGenerator from './dev/ReadmeGenerator'
import MetaTagGenerator from './dev/MetaTagGenerator'
import UserAgentParser from './dev/UserAgentParser'

import UnitConverter from './calculators/UnitConverter'
import PercentageCalculator from './calculators/PercentageCalculator'
import AgeCalculator from './calculators/AgeCalculator'
import BmiCalculator from './calculators/BmiCalculator'
import TipCalculator from './calculators/TipCalculator'
import GstCalculator from './calculators/GstCalculator'
import IncomeTaxCalculator from './calculators/IncomeTaxCalculator'
import CtcCalculator from './calculators/CtcCalculator'
import CgpaConverter from './calculators/CgpaConverter'
import InvoiceGenerator from './calculators/InvoiceGenerator'

import ColorConverter from './color/ColorConverter'
import PaletteGenerator from './color/PaletteGenerator'
import ContrastChecker from './color/ContrastChecker'
import ColorMixer from './color/ColorMixer'
import RandomColor from './color/RandomColor'

import PrimeChecker from './math/PrimeChecker'
import GcdLcm from './math/GcdLcm'
import BaseConverter from './math/BaseConverter'

import Pomodoro from './productivity/Pomodoro'
import Scratchpad from './productivity/Scratchpad'
import SpinnerWheel from './productivity/SpinnerWheel'
import FlashcardApp from './productivity/FlashcardApp'
import ExamCountdown from './productivity/ExamCountdown'

import PasswordGenerator from './security/PasswordGenerator'
import PasswordStrength from './security/PasswordStrength'

import WorldClock from './time/WorldClock'
import Stopwatch from './time/Stopwatch'
import Countdown from './time/Countdown'

import RandomNumber from './random/RandomNumber'
import DiceRoller from './random/DiceRoller'

import QrGenerator from './documents/QrGenerator'
import SignaturePad from './documents/SignaturePad'
import ReceiptMaker from './documents/ReceiptMaker'

import FaviconGenerator from './graphics/FaviconGenerator'
import ImageCompressor from './graphics/ImageCompressor'
import ImageResizer from './graphics/ImageResizer'
import ImageFormatConverter from './graphics/ImageFormatConverter'
import PlaceholderImage from './graphics/PlaceholderImage'
import LetterAvatar from './graphics/LetterAvatar'

import PhotoSignatureResizer from './gov/PhotoSignatureResizer'

import FileHashCalculator from './files/FileHashCalculator'
import ZipCreator from './files/ZipCreator'
import FileSizeConverter from './files/FileSizeConverter'

import UtmBuilder from './marketing/UtmBuilder'
import SitemapGenerator from './marketing/SitemapGenerator'
import RobotsGenerator from './marketing/RobotsGenerator'

import CoinFlip from './fun/CoinFlip'
import AsciiArt from './fun/AsciiArt'

// Maps tool id -> component. Register any new tool here after adding
// its metadata to src/data/categories.js
export const toolComponents = {
  'case-converter': CaseConverter,
  'word-counter': WordCounter,
  'text-diff': TextDiff,
  'duplicate-remover': DuplicateRemover,
  'slug-generator': SlugGenerator,
  'typing-speed-test': TypingSpeedTest,

  'json-formatter': JsonFormatter,
  'base64': Base64Tool,
  'url-encoder': UrlEncoder,
  'uuid-generator': UuidGenerator,
  'hash-generator': HashGenerator,
  'timestamp-converter': TimestampConverter,
  'css-gradient-generator': CssGradientGenerator,
  'box-shadow-generator': BoxShadowGenerator,
  'gitignore-generator': GitignoreGenerator,
  'readme-generator': ReadmeGenerator,
  'meta-tag-generator': MetaTagGenerator,
  'user-agent-parser': UserAgentParser,

  'unit-converter': UnitConverter,
  'percentage-calculator': PercentageCalculator,
  'age-calculator': AgeCalculator,
  'bmi-calculator': BmiCalculator,
  'tip-calculator': TipCalculator,
  'gst-calculator': GstCalculator,
  'income-tax-calculator': IncomeTaxCalculator,
  'ctc-calculator': CtcCalculator,
  'cgpa-converter': CgpaConverter,
  'invoice-generator': InvoiceGenerator,

  'color-converter': ColorConverter,
  'palette-generator': PaletteGenerator,
  'contrast-checker': ContrastChecker,
  'color-mixer': ColorMixer,
  'random-color': RandomColor,

  'prime-checker': PrimeChecker,
  'gcd-lcm': GcdLcm,
  'base-converter': BaseConverter,

  'pomodoro': Pomodoro,
  'scratchpad': Scratchpad,
  'spinner-wheel': SpinnerWheel,
  'flashcard-app': FlashcardApp,
  'exam-countdown': ExamCountdown,

  'password-generator': PasswordGenerator,
  'password-strength': PasswordStrength,

  'world-clock': WorldClock,
  'stopwatch': Stopwatch,
  'countdown': Countdown,

  'random-number': RandomNumber,
  'dice-roller': DiceRoller,

  'qr-generator': QrGenerator,
  'signature-pad': SignaturePad,
  'receipt-maker': ReceiptMaker,

  'favicon-generator': FaviconGenerator,
  'image-compressor': ImageCompressor,
  'image-resizer': ImageResizer,
  'image-format-converter': ImageFormatConverter,
  'placeholder-image': PlaceholderImage,
  'letter-avatar': LetterAvatar,

  'photo-signature-resizer': PhotoSignatureResizer,

  'file-hash-calculator': FileHashCalculator,
  'zip-creator': ZipCreator,
  'file-size-converter': FileSizeConverter,

  'utm-builder': UtmBuilder,
  'sitemap-generator': SitemapGenerator,
  'robots-generator': RobotsGenerator,

  'coin-flip': CoinFlip,
  'ascii-art': AsciiArt,
}
