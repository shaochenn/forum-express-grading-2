const axios = require('axios')

const FALLBACK_FOOD_IMAGES = [
  'https://picsum.photos/seed/restaurant-1/320/240',
  'https://picsum.photos/seed/restaurant-2/320/240',
  'https://picsum.photos/seed/restaurant-3/320/240',
  'https://picsum.photos/seed/restaurant-4/320/240',
  'https://picsum.photos/seed/restaurant-5/320/240'
]

/**
 * 從 Unsplash 抓取指定數量的食物／餐廳照片網址
 * Unsplash 單頁上限通常為 30，因此超過 30 張時會分頁抓取並合併
 * @param {string} query 搜尋關鍵字
 * @param {number} totalCount 目標張數，預設 50
 * @returns {Promise<string[]>}
 */
async function fetchFoodImages (query = 'restaurant', totalCount = 50) {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY
  if (!accessKey) {
    return FALLBACK_FOOD_IMAGES
  }

  const target = Math.max(Number(totalCount) || 50, 1)
  const perPage = Math.min(target, 30)
  const pagesNeeded = Math.ceil(target / perPage)
  const collectedUrls = []

  try {
    for (let page = 1; page <= pagesNeeded; page++) {
      // 最後一頁只需要補齊剩餘數量，避免多抓
      const remaining = target - collectedUrls.length
      const currentPerPage = Math.min(perPage, remaining)

      const response = await axios.get('https://api.unsplash.com/search/photos', {
        params: {
          query,
          page,
          per_page: currentPerPage,
          client_id: accessKey,
          orientation: 'landscape'
        }
      })

      const data = response.data || {}
      const results = Array.isArray(data.results) ? data.results : []

      const pageUrls = results
        .map(item => item.urls && (item.urls.small || item.urls.regular))
        .filter(Boolean)

      collectedUrls.push(...pageUrls)

      // 如果這頁回傳數量少於要求，代表後面已經沒有更多結果了
      if (results.length < currentPerPage || collectedUrls.length >= target) {
        break
      }
    }

    return collectedUrls.length > 0 ? collectedUrls.slice(0, target) : FALLBACK_FOOD_IMAGES
  } catch (err) {
    console.warn('呼叫 Unsplash API 失敗，改用備援圖片:', err.message)
    return FALLBACK_FOOD_IMAGES
  }
}

module.exports = {
  fetchFoodImages
}
