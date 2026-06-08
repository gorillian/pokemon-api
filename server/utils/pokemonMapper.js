function titleCase(name) {
  return name.charAt(0).toUpperCase() + name.slice(1)
}

function formatAbilities(abilities) {
  return abilities
    .map(({ ability }) => titleCase(ability.name))
    .join(', ')
}

function parseIdFromUrl(url) {
  return Number(url.match(/\/pokemon\/(\d+)/)[1])
}

function thumbnailUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
}

export function mapListItem(result) {
  const id = parseIdFromUrl(result.url)
  return {
    id,
    name: titleCase(result.name),
    thumbnail: thumbnailUrl(id),
  }
}

export function mapDetail(data) {
  const image =
    data.sprites?.other?.['official-artwork']?.front_default ||
    data.sprites?.front_default ||
    thumbnailUrl(data.id)

  return {
    id: data.id,
    name: titleCase(data.name),
    height: data.height,
    weight: data.weight,
    abilities: formatAbilities(data.abilities),
    image,
  }
}
