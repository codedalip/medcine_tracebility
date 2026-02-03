let web3, contract, account;

const popupEl = document.getElementById("popup");
const popupIconEl = document.getElementById("popupIcon");
const popupMsgEl = document.getElementById("popupMsg");
const loaderEl = document.getElementById("loader");

const contractAddress = "0xA768f2B11956aAE72d071e71391A28DA7b1606FC";
const contractABI = [
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "inputs": [],
      "name": "admin",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "isDistributor",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "isManufacturer",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "isRetailer",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_addr",
          "type": "address"
        }
      ],
      "name": "registerManufacturer",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_addr",
          "type": "address"
        }
      ],
      "name": "registerDistributor",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "_addr",
          "type": "address"
        }
      ],
      "name": "registerRetailer",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_medicineId",
          "type": "string"
        }
      ],
      "name": "createMedicine",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_medicineId",
          "type": "string"
        }
      ],
      "name": "confirmDistributor",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_medicineId",
          "type": "string"
        }
      ],
      "name": "confirmRetailer",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "_medicineId",
          "type": "string"
        }
      ],
      "name": "getMedicineHistory",
      "outputs": [
        {
          "internalType": "bool",
          "name": "exists",
          "type": "bool"
        },
        {
          "internalType": "enum MedicineAuthenticity.Status",
          "name": "status",
          "type": "uint8"
        },
        {
          "components": [
            {
              "internalType": "address",
              "name": "actor",
              "type": "address"
            },
            {
              "internalType": "string",
              "name": "role",
              "type": "string"
            },
            {
              "internalType": "uint256",
              "name": "timestamp",
              "type": "uint256"
            }
          ],
          "internalType": "struct MedicineAuthenticity.Step[]",
          "name": "history",
          "type": "tuple[]"
        }
      ],
      "stateMutability": "view",
      "type": "function",
      "constant": true
    }
  ];

function enterApp() {
    document.getElementById("landing").style.display = "none";
    document.getElementById("app").style.display = "block";
}

// function showTab(id, btn) {
//     document.querySelectorAll("section").forEach(s => s.style.display = "none");
//     document.getElementById(id).style.display = "block";
//     document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));
//     btn.classList.add("active");
// }
function showTab(id, ) {
  document.querySelectorAll("section").forEach(s => {
    s.style.display = "none";
  });

  // const activeSection = document.getElementById(id);
  // activeSection.style.display = "block";

  document.getElementById(id).style.display = "block"; 

  // Stop any previous scan
  if (window.html5QrCode) {
    try { window.html5QrCode.stop(); } catch(e){}
  }
}


function loader(show) {
    loaderEl.style.display = show ? "flex" : "none";
}

function popup(success, msg) {
    popupIconEl.innerHTML = success ? "✔" : "X";
    popupMsgEl.innerText = msg;
    popupEl.style.display = "flex";
    setTimeout(() => popupEl.style.display = "none", 2000);
}

async function connect() {
    if (!window.ethereum) {
        alert("Please install MetaMask");
        return;
    }
    web3 = new Web3(window.ethereum);
    await ethereum.request({ method: "eth_requestAccounts" });
    account = (await web3.eth.getAccounts())[0];
    document.getElementById("wallet").innerText = "Wallet: " + account;
    contract = new web3.eth.Contract(contractABI, contractAddress);
    popup(true, "Wallet Connected");
}

function registerManufacturer() {
    loader(true);
    contract.methods.registerManufacturer(manuAddr.value).send({ from: account })
        .on("receipt", () => { popup(true, "Manufacturer Registered"); loader(false); })
        .on("error", () => { popup(false, "Transaction Failed"); loader(false); });
}

function registerDistributor() {
    loader(true);
    contract.methods.registerDistributor(distAddr.value).send({ from: account })
        .on("receipt", () => { popup(true, "Distributor Registered"); loader(false); })
        .on("error", () => { popup(false, "Transaction Failed"); loader(false); });
}

function registerRetailer() {
    loader(true);
    contract.methods.registerRetailer(retAddr.value).send({ from: account })
        .on("receipt", () => { popup(true, "Retailer Registered"); loader(false); })
        .on("error", () => { popup(false, "Transaction Failed"); loader(false); });
}

// function createMedicine() {
//     loader(true);
//     contract.methods.createMedicine(medCreate.value).send({ from: account })
//         .on("receipt", () => {
//             qr.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${medCreate.value}">`;
//             popup(true, "Medicine Created"); loader(false);
//         })
//         .on("error", () => { popup(false, "Transaction Failed"); loader(false); });
// }

async function createMedicine() {
  loader(true);

  const plainId = medCreate.value;

  if (!plainId) {
    popup(false, "Enter Medicine ID");
    loader(false);
    return;
  }

  // Convert to SHA-1
  const hashedId = await sha1(plainId);

  console.log("Original ID:", plainId);
  console.log("SHA-1 Hash:", hashedId);

  contract.methods.createMedicine(hashedId).send({ from: account })
    .on("receipt", () => {
      // QR code with hashed ID
      qr.innerHTML = `
        <p style = "color: dodgerblue; padding: 10px"><b>Hashed Medicine ID:</b><br>${hashedId}</p>
        <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${hashedId}">
      `;
      popup(true, "Medicine Created with SHA-1 ID");
      loader(false);
    })
    .on("error", () => {
      popup(false, "Transaction Failed");
      loader(false);
    });
}


function confirmDistributor() {
    loader(true);
    contract.methods.confirmDistributor(medDist.value).send({ from: account })
        .on("receipt", () => { popup(true, "Distributor Confirmed"); loader(false); })
        .on("error", () => { popup(false, "ID mismatch"); loader(false); });
}

function confirmRetailer() {
    loader(true);
    contract.methods.confirmRetailer(medRetail.value).send({ from: account })
        .on("receipt", () => { popup(true, "Retailer Confirmed"); loader(false); })
        .on("error", () => { popup(false, "ID mismatch"); loader(false); });
}

async function verify() {
    const data = await contract.methods.getMedicineHistory(verifyId.value).call();
    let out = "";
    
    // data.history.forEach(h => out += `\n${h.role} - ${h.actor}\n`);
    data.history.forEach((h, index) => {
      const date = new Date(h.timestamp * 1000);

      const formattedDate = date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });

      out += `${index + 1}. ${h.role}\n`;
      out += `   Address: ${h.actor}\n`;
      out += `   Time: ${formattedDate}\n`;
    });
    out += data.status == 2 ? "\nSOLD" : "\nTempered";
    result.innerText = out;
}

function myFunction() {
    document.getElementById("myDropdown").classList.toggle("show");
}

// Close the dropdown menu if the user clicks outside of it
window.onclick = function (event) {
    if (!event.target.matches('.dropbtn')) {
        var dropdowns = document.getElementsByClassName("dropdown-content");
        var i;
        for (i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

let html5QrCode;

function startScan(inputId, readerId) {

    document.getElementById(readerId).style.display = "block";

if (html5QrCode) {
    html5QrCode.stop().catch(() => {});
  }

  // const readerDiv = document.getElementById("reader");
  // readerDiv.innerHTML = "";

  html5QrCode = new Html5Qrcode(readerId);

  Html5Qrcode.getCameras().then(devices => {
    if (devices && devices.length) {
      const cameraId = devices[0].id;

      html5QrCode.start(
        cameraId,
        { fps: 10, qrbox: 250 },
        qrCodeMessage => {
          document.getElementById(inputId).value = qrCodeMessage;
          html5QrCode.stop();
          popup(true, "QR Scanned Successfully");
        },
        errorMessage => {
          // ignore scan errors
        }
      );
    }
  }).catch(err => {
    alert("Camera not found");
  });
}

function scanFromFile(event, inputId, readerId) {
  const file = event.target.files[0];
  if (!file) return;

  // const html5QrCode = new Html5Qrcode(readerId);

  // html5QrCode.scanFile(file, true)
  //   .then(decodedText => {
  //     document.getElementById(inputId).value = decodedText;
  //     popup(true, "QR Uploaded Successfully");
  //   })
  //   .catch(err => {
  //     popup(false, "Invalid QR Code");
  //   });

  const qr = new Html5Qrcode(readerId);

  qr.scanFile(file, true)
    .then(decodedText => {
      document.getElementById(inputId).value = decodedText;
      popup(true, "QR Uploaded Successfully");
    })
    .catch(err => {
      popup(false, "Invalid QR Code");
    });
}
showTab("consumer");


async function sha1(message) {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-1", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
  return hashHex;
}
