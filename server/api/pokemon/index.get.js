import { getList } from '../../services/pokemonService.js'

export default defineEventHandler(async () => getList())
