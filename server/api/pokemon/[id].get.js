import { getById } from '../../services/pokemonService.js'

export default defineEventHandler(async (event) => {
  try {
    return await getById(getRouterParam(event, 'id'))
  } catch {
    throw createError({ statusCode: 404, statusMessage: 'Pokémon not found' })
  }
})
