const { defineConfig } = require('cypress')
const { Client } = require('pg')

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        async queryDb(query) {
          const client = new Client({ connectionString: config.env.DB_URL })
          await client.connect()
          try {
            const res = await client.query(query)
            return res.rows
          } finally {
            await client.end()
          }
        }
      })
      return config
    }
  }
})