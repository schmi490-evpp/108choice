import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import {
  getFirestore, doc, runTransaction, onSnapshot,
  collection, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";
import { firebaseConfig, CAP_PER_ELEMENT } from "./firebase-config.js";
import { ELEMENTS } from "./data.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const grid = document.getElementById("element-grid");
const statusEl = document.getElementById("connection-status");
const backdrop = document.getElementById("modal-backdrop");
const modalTitle = document.getElementById("modal-title");
const modalSlotLabel = document.getElementById("modal-slot-label");
const modalError = document.getElementById("modal-error");
const name1Input = document.getElementById("name1");
const name2Input = document.getElementById("name2");
const cancelBtn = document.getElementById("modal-cancel");
const confirmBtn = document.getElementById("modal-confirm");

// Build a flat lookup: slot.id -> { element, slot }
const slotIndex = new Map();
ELEMENTS.forEach((el) => {
  el.slots.forEach((slot) => {
    slotIndex.set(slot.id, { element: el, slot });
  });
});

let claimedSlots = {};   // slotId -> { names, timestamp }
let elementCounts = {};  // symbol -> count

let activeClaim = null;  // slot currently open in the modal

// ---------- Rendering ----------

function render() {
  grid.innerHTML = "";
  ELEMENTS.forEach((el) => {
    const count = elementCounts[el.symbol] || 0;
    const isFull = count >= CAP_PER_ELEMENT;

    const card = document.createElement("div");
    card.className = "element-card" + (isFull ? " full" : "");

    const heading = document.createElement("h2");
    heading.textContent = `${el.name} (${el.symbol})`;
    card.appendChild(heading);

    const capNote = document.createElement("div");
    capNote.className = "cap-note";
    capNote.textContent = isFull
      ? `Full — ${count}/${CAP_PER_ELEMENT} pairs already assigned`
      : `${count}/${CAP_PER_ELEMENT} pairs assigned so far`;
    card.appendChild(capNote);

    el.slots.forEach((slot) => {
      const row = document.createElement("div");
      row.className = "slot-row";

      const labelWrap = document.createElement("div");
      const label = document.createElement("span");
      label.className = "slot-label" + (claimedSlots[slot.id] ? " slot-taken" : "");
      label.textContent = slot.label;
      labelWrap.appendChild(label);

      if (claimedSlots[slot.id]) {
        const who = document.createElement("span");
        who.className = "slot-claimant";
        who.textContent = `Claimed by ${claimedSlots[slot.id].names}`;
        labelWrap.appendChild(who);
      }
      row.appendChild(labelWrap);

      const btn = document.createElement("button");
      btn.className = "btn primary";
      btn.textContent = "Claim";
      const disabled = !!claimedSlots[slot.id] || (isFull && !claimedSlots[slot.id]);
      btn.disabled = disabled;
      if (claimedSlots[slot.id]) btn.textContent = "Taken";
      else if (isFull) btn.textContent = "Element full";
      btn.addEventListener("click", () => openModal(el, slot));
      row.appendChild(btn);

      card.appendChild(row);
    });

    grid.appendChild(card);
  });
}

// ---------- Modal ----------

function openModal(element, slot) {
  activeClaim = { element, slot };
  modalTitle.textContent = `${element.name} (${element.symbol})`;
  modalSlotLabel.textContent = slot.label;
  modalError.textContent = "";
  name1Input.value = "";
  name2Input.value = "";
  backdrop.classList.add("open");
  name1Input.focus();
}

function closeModal() {
  backdrop.classList.remove("open");
  activeClaim = null;
}

cancelBtn.addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => {
  if (e.target === backdrop) closeModal();
});

confirmBtn.addEventListener("click", async () => {
  if (!activeClaim) return;
  const name1 = name1Input.value.trim();
  const name2 = name2Input.value.trim();

  if (!name1) {
    modalError.textContent = "Please enter at least one name.";
    return;
  }

  const names = name2 ? `${name1} & ${name2}` : name1;
  confirmBtn.disabled = true;
  confirmBtn.textContent = "Claiming…";

  const result = await claimSlot(activeClaim.element, activeClaim.slot, names);

  confirmBtn.disabled = false;
  confirmBtn.textContent = "Confirm Claim";

  if (result.success) {
    closeModal();
  } else {
    modalError.textContent = result.message;
  }
});

// ---------- Firestore transaction: this is what makes "dibs" actually safe ----------

async function claimSlot(element, slot, names) {
  const signupRef = doc(db, "signups", slot.id);
  const countRef = doc(db, "elementCounts", element.symbol);

  try {
    await runTransaction(db, async (tx) => {
      const signupSnap = await tx.get(signupRef);
      if (signupSnap.exists()) {
        throw new Error("Someone just claimed this a moment ago — pick another option.");
      }

      const countSnap = await tx.get(countRef);
      const currentCount = countSnap.exists() ? countSnap.data().count : 0;
      if (currentCount >= CAP_PER_ELEMENT) {
        throw new Error(`${element.name} just reached its limit of ${CAP_PER_ELEMENT} pairs.`);
      }

      tx.set(signupRef, {
        element: element.symbol,
        elementName: element.name,
        slotLabel: slot.label,
        names,
        timestamp: serverTimestamp(),
      });

      tx.set(countRef, { count: currentCount + 1 });
    });

    return { success: true };
  } catch (err) {
    return { success: false, message: err.message || "Something went wrong. Try again." };
  }
}

// ---------- Real-time listeners ----------

onSnapshot(collection(db, "signups"), (snapshot) => {
  claimedSlots = {};
  snapshot.forEach((docSnap) => {
    claimedSlots[docSnap.id] = docSnap.data();
  });
  render();
}, (err) => {
  statusEl.textContent = "Could not connect — check firebase-config.js and Firestore rules.";
  console.error(err);
});

onSnapshot(collection(db, "elementCounts"), (snapshot) => {
  elementCounts = {};
  snapshot.forEach((docSnap) => {
    elementCounts[docSnap.id] = docSnap.data().count;
  });
  render();
});

statusEl.textContent = "Connected — live sign-up sheet";
render();
