import { CairnPoster } from './CairnPoster'
import { CandlesPoster } from './CandlesPoster'
import { SignpostPoster } from './SignpostPoster'
import { VaultPoster } from './VaultPoster'

export const posters = {
  candles: CandlesPoster,
  vault: VaultPoster,
  cairn: CairnPoster,
  signpost: SignpostPoster,
}
