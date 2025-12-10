import { useState } from "react"

const Input = () => {
  const [bill, setBill] = useState(0)
  const [serviceQuality, setServiceQuality] = useState("20")
  const [friendServiceQuality, setFriendServiceQuality] = useState("20")

  const handleChange = (event) => {
    setBill(Number(event.target.value))
  }

  const handleService = (event) => {
    setServiceQuality(event.target.value)
  }

  const handleFriendService = (event) => {
    setFriendServiceQuality(event.target.value)
  }

  const tip = (Number(serviceQuality) + Number(friendServiceQuality)) / 2
  const totalTip = Number(bill * (tip / 100))

  return (
    <div>
      <div className="entry">
        <p>How much was the bill?</p>
        <input
          type="number"
          placeholder="0"
          value={bill}
          onChange={handleChange}
        />
      </div>
      <div className="entry">
        <p>How did you like the service?</p>
        <select onChange={handleService} value={serviceQuality}>
          <option value="20">Absolutely amazing! - 20%</option>
          <option value="10">It was good - 10%</option>
          <option value="5">It was okay - 5%</option>
          <option value="0">Dissatisfied - 0%</option>
        </select>
      </div>
      <div className="entry">
        <p>How did your friend like the service?</p>
        <select onChange={handleFriendService} value={friendServiceQuality}>
          <option value="20">Absolutely amazing! - 20%</option>
          <option value="10">It was good - 10%</option>
          <option value="5">It was okay - 5%</option>
          <option value="0">Dissatisfied - 0%</option>
        </select>
      </div>
      <p>
        {bill > 0 &&
          `You pay $${bill + totalTip} ($${bill} + $${totalTip} tip)`}
      </p>
    </div>
  )
}

export default Input
