import axios from 'axios'

function Createfood() {
  function handleSubmit(event) {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    axios.post('/api/auth/', formData, { withCredentials: true })
      .then(({ data }) => {
        window.alert(data.message || 'Food video uploaded successfully.')
        form.reset()
      })
      .catch((requestError) => {
        window.alert(
          requestError.response?.data?.message ||
            'Unable to upload the food video. Please try again.',
        )
      })
  }

  return (
    <main className="create-food-page">
      <section className="create-food-card" aria-labelledby="create-food-title">
        <p className="create-food-eyebrow">Food partner</p>
        <h1 id="create-food-title">Share a food video</h1>
        <p className="create-food-intro">
          Add a meal and its video to your store.
        </p>

        <form className="create-food-form" onSubmit={handleSubmit}>
          <label htmlFor="food-name">Food name</label>
          <input
            autoComplete="off"
            id="food-name"
            name="name"
            placeholder="e.g. Grilled vegetable bowl"
            required
          />

          <label htmlFor="food-description">Description</label>
          <textarea
            id="food-description"
            name="desc"
            placeholder="Tell people what makes this dish special"
            rows="4"
          />

          <label htmlFor="food-video">Food video</label>
          <input
            accept="video/*"
            id="food-video"
            name="video"
            required
            type="file"
          />

          <button className="create-food-submit" type="submit">
            Upload food video
          </button>
        </form>
      </section>
    </main>
  )
}

export default Createfood
