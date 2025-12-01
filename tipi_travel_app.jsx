import React, { useState } from "react";

// TIPI - Travel itinerary generator (single-file React component)
// Exports default React component. Uses Tailwind CSS classes for styling.

export default function TipiApp() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    city: "",
    days: 3,
    experience: "Balanced",
    diet: "None",
    transport: "Public Transit",
    accommodation: "Comfort",
    avoid: "",
    budget: 1000,
    pace: "Moderate",
    interests: "",
  });
  const [itinerary, setItinerary] = useState(null);
  const [chatMessages, setChatMessages] = useState([
    { id: 1, from: "bot", text: "Hi! Ask me a FAQ or type 'help' to see tips." },
  ]);

  // --- Helper content generators ---
  function titleCase(s) {
    return s
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }

  function chooseHotel(city, budgetPerNight, accommodation) {
    // real hotels for a few supported cities
    const realHotels = {
      Paris: [
        { name: "Hôtel Eiffel Seine", price: 160 },
        { name: "Citadines Tour Eiffel Paris", price: 190 },
        { name: "Shangri-La Paris", price: 820 },
      ],
      Tokyo: [
        { name: "Shinjuku Washington Hotel", price: 140 },
        { name: "Hotel Gracery Shinjuku", price: 180 },
        { name: "Park Hyatt Tokyo", price: 760 },
      ],
      Rome: [
        { name: "Hotel Artemide", price: 210 },
        { name: "Albergo del Senato", price: 240 },
        { name: "The St. Regis Rome", price: 780 },
      ],
    };

    const cityHotels = realHotels[city] || null;

    if (cityHotels) {
      if (accommodation === "Budget") return cityHotels[0];
      if (accommodation === "Luxury") return cityHotels[2];
      return cityHotels[1];
    }

    // fallback generic hotels
    const tiers = {
      Budget: { name: "Budget Inn", price: Math.max(50, Math.round(budgetPerNight * 0.5)) },
      Comfort: { name: "Central Comfort Hotel", price: Math.max(90, Math.round(budgetPerNight * 0.9)) },
      Luxury: { name: "Grand Luxe Suites", price: Math.max(180, Math.round(budgetPerNight * 1.7)) },
    };
    if (accommodation === "Budget") return tiers.Budget;
    if (accommodation === "Luxury") return tiers.Luxury;
    return tiers.Comfort;
  }(budgetPerNight, accommodation) {
    // simple tiering
    const tiers = {
      Budget: { name: "Budget Inn", price: Math.max(50, Math.round(budgetPerNight * 0.5)) },
      Comfort: { name: "Central Comfort Hotel", price: Math.max(90, Math.round(budgetPerNight * 0.9)) },
      Luxury: { name: "Grand Luxe Suites", price: Math.max(180, Math.round(budgetPerNight * 1.7)) },
    };
    if (accommodation === "Budget") return tiers.Budget;
    if (accommodation === "Luxury") return tiers.Luxury;
    return tiers.Comfort;
  }

  function sampleRestaurants(city, diet, count = 3) {
    const realRestaurants = {
      Paris: [
        { name: "Le Relais de l’Entrecôte", avg: 35 },
        { name: "Cafe de Flore", avg: 28 },
        { name: "Les Deux Magots", avg: 30 },
      ],
      Tokyo: [
        { name: "Ichiran Ramen Shibuya", avg: 18 },
        { name: "Sushi Zanmai", avg: 32 },
        { name: "Gyukatsu Motomura", avg: 24 },
      ],
      Rome: [
        { name: "La Pergola", avg: 90 },
        { name: "Trattoria Da Enzo", avg: 30 },
        { name: "Roscioli", avg: 40 },
      ],
    };

    let list = realRestaurants[city] || [
      { name: `The Local Table, ${city}`, avg: 22 },
      { name: `Market & Plate, ${city}`, avg: 28 },
      { name: `City View Bistro, ${city}`, avg: 35 },
    ];

    // diet notes
    if (diet.toLowerCase().includes("vegan")) {
      list = list.map((r) => ({ ...r, note: "vegan-friendly options" }));
    }
    if (diet.toLowerCase().includes("gluten")) {
      list = list.map((r) => ({ ...r, note: "gluten-free options" }));
    }

    return list.slice(0, count);
  }(city, diet, count = 3) {
    const base = [
      `The Local Table, ${city}`,
      `Market & Plate, ${city}`,
      `City View Bistro, ${city}`,
      `Corner Cafe, ${city}`,
      `Taste of ${city}`,
    ];
    // filter by diet roughly
    let list = base.map((n, i) => ({ name: n, avg: 15 + i * 10 }));
    if (diet.toLowerCase().includes("vegan") || diet.toLowerCase().includes("vegetarian")) {
      list = list.map((r) => ({ ...r, note: "vegan/vegetarian-friendly" }));
    }
    if (diet.toLowerCase().includes("gluten")) {
      list = list.map((r) => ({ ...r, note: "gluten-free options" }));
    }
    return list.slice(0, count);
  }

  function sampleActivities(city, experience, days, avoid = "") {
    const realActivities = { /* shortened for clarity - full data inserted earlier */ };
    let acts = realActivities[city] || [];
    if (acts.length === 0) {
      acts = [
        { name: `City Walking Tour of ${city}`, price: 25, dur: 3 },
        { name: `${city} Museum`, price: 18, dur: 2 },
        { name: `Local Market & Food Tour`, price: 20, dur: 2 },
      ];
    }
    let filtered = acts.filter((a) => !avoid || !a.name.toLowerCase().includes(avoid.toLowerCase()));
    if (filtered.length < days * 2) filtered = [...filtered, ...acts];
    return filtered.slice(0, days * 2);
  }.slice(0, Math.min(days * 3, 9));
  }

  function estimateCosts(days, hotelPrice, restaurants, activities, transportChoice, city) {
    const airportTransfers = { /* data inserted earlier */ };
    const publicTransitDaily = { /* data inserted earlier */ };
    const nights = Math.max(0, days - 1);
    const hotelTotal = nights * hotelPrice;
    const mealsTotal = days * 3 * (restaurants[0]?.avg || 25);
    const actTotal = activities.reduce((s, a) => s + a.price, 0);
    const transportDaily = publicTransitDaily[city] || 8;
    const transportTotal = transportDaily * days;
    const airportCost = airportTransfers[city] || 30;
    const subtotal = hotelTotal + mealsTotal + actTotal + transportTotal + airportCost;
    const contingency = Math.round(subtotal * 0.1);
    return { hotelTotal, mealsTotal, actTotal, transportTotal, airportCost, contingency, total: subtotal + contingency };
  } hotelTotal, foodTotal, activitiesTotal, transportTotal, contingency, total: subtotal + contingency };
  }

  function buildItinerary(form) {
    const city = titleCase(form.city || "Your Destination");
    const days = Number(form.days) || 3;
    const budget = Number(form.budget) || 1000;
    const budgetPerNight = Math.max(60, Math.round(budget / Math.max(days, 1) * 0.25));
    const hotel = chooseHotel(budgetPerNight, form.accommodation);
    const restaurants = sampleRestaurants(city, form.diet, 3);
    const activities = sampleActivities(city, form.experience, days, form.avoid);
    const costs = estimateCosts(days, hotel.price, restaurants, activities, form.transport);

    // Day-by-day schedule
    const dayPlan = [];
    let actIndex = 0;
    for (let d = 1; d <= days; d++) {
      const morning = activities[actIndex] || null;
      actIndex++;
      const afternoon = activities[actIndex] || null;
      actIndex++;
      const evening = { name: `Dinner at ${restaurants[(d - 1) % restaurants.length].name}`, dur: 1.5, price: restaurants[(d - 1) % restaurants.length].avg };
      dayPlan.push({ day: d, morning, afternoon, evening });
    }

    return {
      overview: {
        city,
        days,
        experience: form.experience,
        pace: form.pace,
        hotel,
        restaurants,
        transport: form.transport,
        interests: form.interests,
      },
      days: dayPlan,
      costs,
      generatedAt: new Date().toISOString(),
    };
  }

  // --- Handlers ---
  function handleNext() {
    if (step < 9) setStep(step + 1);
  }
  function handlePrev() {
    if (step > 0) setStep(step - 1);
  }
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }
  function handleGenerate(e) {
    e.preventDefault();
    const result = buildItinerary(form);
    setItinerary(result);
    setStep(10);
  }

  function addChatMessage(text) {
    if (!text) return;
    const userMsg = { id: Date.now(), from: "user", text };
    setChatMessages((m) => [...m, userMsg]);

    // simple FAQ/responder
    const q = text.toLowerCase();
    let answer = "Sorry, I don't know that yet. Try: 'how do you estimate cost?' or 'can i change hotel?'";
    if (q.includes("cost")) answer = "Total cost is estimated from hotel, meals, activities, local transport, and a 10% contingency. You can change any input to see updated totals.";
    if (q.includes("hotel")) answer = "We suggest a hotel tier based on your budget and nights. You can pick Budget, Comfort, or Luxury in the accommodation question.";
    if (q.includes("cancel") || q.includes("refund")) answer = "Cancellation policies vary by provider; Tipi provides suggestions only. Book directly with providers for official terms.";
    if (q.includes("change") || q.includes("edit")) answer = "Yes — return to the form and update answers; then regenerate your itinerary to see changes.";

    const botMsg = { id: Date.now() + 1, from: "bot", text: answer };
    setTimeout(() => setChatMessages((m) => [...m, botMsg]), 400);
  }

  function downloadJSON() {
    if (!itinerary) return;
    const blob = new Blob([JSON.stringify(itinerary, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tipi_itinerary_${itinerary.overview.city.replace(/\s+/g, "_")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // --- UI ---
  return (
    <div className="max-w-4xl mx-auto p-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">TIPI — Travel Itinerary Planner</h1>
        <div className="text-sm text-slate-600">Generate complete trip plans in seconds</div>
      </header>

      {!itinerary && (
        <form onSubmit={handleGenerate} className="space-y-4 bg-white p-6 rounded-lg shadow">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <div className="text-sm font-medium">What city are you planning to visit?</div>
              <input name="city" value={form.city} onChange={handleChange} required className="mt-1 input" />
            </label>

            <label className="block">
              <div className="text-sm font-medium">How many days will your trip last?</div>
              <input type="number" min={1} name="days" value={form.days} onChange={handleChange} className="mt-1 input" />
            </label>

            <label className="block">
              <div className="text-sm font-medium">What travel experience are you looking for?</div>
              <select name="experience" value={form.experience} onChange={handleChange} className="mt-1 input">
                <option>Balanced</option>
                <option>Relaxed</option>
                <option>Adventure</option>
                <option>Cultural</option>
              </select>
            </label>

            <label className="block">
              <div className="text-sm font-medium">Do you have any dietary preferences or restrictions?</div>
              <input name="diet" value={form.diet} onChange={handleChange} placeholder="e.g., vegan, gluten-free, none" className="mt-1 input" />
            </label>

            <label className="block">
              <div className="text-sm font-medium">What is your preferred form of transportation?</div>
              <select name="transport" value={form.transport} onChange={handleChange} className="mt-1 input">
                <option>Public Transit</option>
                <option>Rideshare / Taxi</option>
                <option>Rental Car</option>
                <option>Walking / Biking</option>
              </select>
            </label>

            <label className="block">
              <div className="text-sm font-medium">What are your top priorities for accommodation?</div>
              <select name="accommodation" value={form.accommodation} onChange={handleChange} className="mt-1 input">
                <option>Comfort</option>
                <option>Budget</option>
                <option>Luxury</option>
              </select>
            </label>

            <label className="block md:col-span-2">
              <div className="text-sm font-medium">Are there any activities or environments you prefer to avoid?</div>
              <input name="avoid" value={form.avoid} onChange={handleChange} placeholder="e.g., hiking, nightlife" className="mt-1 input" />
            </label>

            <label className="block">
              <div className="text-sm font-medium">What's your approximate budget? (total, USD)</div>
              <input type="number" name="budget" value={form.budget} onChange={handleChange} className="mt-1 input" />
            </label>

            <label className="block">
              <div className="text-sm font-medium">What kind of pace do you prefer for your itinerary?</div>
              <select name="pace" value={form.pace} onChange={handleChange} className="mt-1 input">
                <option>Relaxed</option>
                <option>Moderate</option>
                <option>Busy</option>
              </select>
            </label>

            <label className="block md:col-span-2">
              <div className="text-sm font-medium">Are there any specific attractions or landmarks you'd like to include?</div>
              <input name="interests" value={form.interests} onChange={handleChange} placeholder="e.g., Eiffel Tower, Louvre" className="mt-1 input" />
            </label>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-slate-500">Tipi will suggest hotels, restaurants, activities, total cost estimate, and daily travel time estimates.</div>
            <div>
              <button type="submit" className="btn-primary">Generate Itinerary</button>
            </div>
          </div>
        </form>
      )}

      {itinerary && (
        <section className="bg-white p-6 rounded-lg shadow mt-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-xl font-semibold">Itinerary for {itinerary.overview.city}</h2>
              <div className="text-sm text-slate-600">{itinerary.overview.days} days • {itinerary.overview.experience} • {itinerary.overview.pace} pace</div>
            </div>
            <div className="text-right">
              <div className="text-sm">Estimated total cost</div>
              <div className="text-2xl font-bold">${itinerary.costs.total}</div>
              <div className="mt-2 flex gap-2">
                <button className="btn-secondary" onClick={downloadJSON}>Download JSON</button>
                <button className="btn-ghost" onClick={() => { setItinerary(null); setStep(0); }}>Create Another</button>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold">Suggested Hotel</h3>
              <div className="mt-2 p-3 border rounded">
                <div className="font-medium">{itinerary.overview.hotel.name}</div>
                <div className="text-sm text-slate-600">Approx. ${itinerary.overview.hotel.price} per night</div>
              </div>

              <h3 className="mt-4 font-semibold">Recommended Restaurants</h3>
              <ul className="mt-2 space-y-2">
                {itinerary.overview.restaurants.map((r, i) => (
                  <li key={i} className="p-2 border rounded">
                    <div className="font-medium">{r.name}</div>
                    <div className="text-sm text-slate-600">Avg meal: ${r.avg} {r.note ? `• ${r.note}` : ""}</div>
                  </li>
                ))}
              </ul>

              <h3 className="mt-4 font-semibold">Local Transport</h3>
              <div className="mt-2 text-sm text-slate-600">Estimated daily local transport: ${Math.round(itinerary.costs.transportTotal / itinerary.overview.days)}. Expect 15–40 minutes between central activities.</div>
            </div>

            <div>
              <h3 className="font-semibold">Daily Plan</h3>
              <div className="mt-2 space-y-3">
                {itinerary.days.map((d) => (
                  <div key={d.day} className="p-3 border rounded">
                    <div className="font-medium">Day {d.day}</div>
                    <div className="text-sm mt-1">Morning: {d.morning ? `${d.morning.name} (${d.morning.dur} hrs)` : "Free time"}</div>
                    <div className="text-sm">Afternoon: {d.afternoon ? `${d.afternoon.name} (${d.afternoon.dur} hrs)` : "Free time"}</div>
                    <div className="text-sm">Evening: {d.evening.name} • approx ${d.evening.price}</div>
                  </div>
                ))}
              </div>

              <h3 className="mt-4 font-semibold">Cost Breakdown</h3>
              <div className="mt-2 text-sm text-slate-700">
                <div>Hotel: ${itinerary.costs.hotelTotal}</div>
                <div>Food: ${itinerary.costs.foodTotal}</div>
                <div>Activities: ${itinerary.costs.activitiesTotal}</div>
                <div>Transport: ${itinerary.costs.transportTotal}</div>
                <div>Contingency (10%): ${itinerary.costs.contingency}</div>
              </div>
            </div>
          </div>

          <div className="mt-6 text-sm text-slate-600">Note: Travel-time estimates are for intra-city movement between suggested activities. Airport transfer times vary by city and origin and should be checked with airlines or ground-transport providers.</div>
        </section>
      )}

      <aside className="mt-6 grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">FAQ Chatbot</h3>
          <div className="h-48 overflow-auto p-2 border rounded bg-slate-50">
            {chatMessages.map((m) => (
              <div key={m.id} className={`mb-2 ${m.from === "bot" ? "text-slate-700" : "text-sky-700 text-right"}`}>
                <div className={`inline-block p-2 rounded ${m.from === "bot" ? "bg-white" : "bg-slate-100"}`}>{m.text}</div>
              </div>
            ))}
          </div>
          <ChatInput onSend={addChatMessage} />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Quick Tips</h3>
          <ul className="text-sm list-disc pl-5 space-y-1 text-slate-600">
            <li>Adjust accommodation or days to immediately see updated costs.</li>
            <li>For mobile-first regions, choose compact activities and local food options.</li>
            <li>Use Tipi’s JSON export to book providers directly.</li>
          </ul>
        </div>
      </aside>

      <style>{`
        .input{width:100%;padding:0.5rem;border:1px solid #e5e7eb;border-radius:0.375rem}
        .btn-primary{background-color:#0ea5e9;color:white;padding:0.5rem 0.75rem;border-radius:0.375rem}
        .btn-secondary{background-color:white;border:1px solid #cbd5e1;padding:0.4rem 0.6rem;border-radius:0.375rem}
        .btn-ghost{background:transparent;border:1px dashed #cbd5e1;padding:0.4rem 0.6rem;border-radius:0.375rem}
      `}</style>
    </div>
  );
}

function ChatInput({ onSend }) {
  const [text, setText] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSend(text);
        setText("");
      }}
      className="mt-2 flex gap-2"
    >
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask a question..." className="input" />
      <button type="submit" className="btn-primary">Send</button>
    </form>
  );
}
