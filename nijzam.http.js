const childProcess = require('child_process');
const axios = require('axios');
const cheerio = require('cheerio');

// Fungsi untuk menampilkan ANSI art
function tampilkanAnsiArt() {
  childProcess.execSync('./ansi.sh');
}

// Fungsi untuk menampilkan menu
function tampilkanMenu() {
  console.log('1. Web Crawler');
  console.log('2. SQL Injection Scanner');
  console.log('3. XSS Scanner');
  console.log('4. File Inclusion Scanner');
  console.log('5. John the Ripper');
  console.log('6. XSS Check Ganas');
  console.log('7. SQL Mop');
  console.log('8. Bug Scanner');
  console.log('9. Keluar');
}

// Fungsi untuk XSS Check Ganas
async function xssCheckGanas(url) {
  try {
    const response = await axios.get(url + '<script>alert("XSS")</script>');
    if (response.data.includes('<script>alert("XSS")</script>')) {
      console.log('XSS ditemukan!');
    } else {
      console.log('XSS tidak ditemukan.');
    }
  } catch (error) {
    console.error(error);
  }
}

// Fungsi untuk John the Ripper
function johnTheRipper(passwordFile) {
  try {
    childProcess.execSync(`john --wordlist=/usr/share/wordlists/rockyou.txt ${passwordFile}`);
  } catch (error) {
    console.error(error);
  }
}

// Fungsi untuk SQL Mop
async function sqlMop(url) {
  try {
    const response = await axios.get(url + "' OR 1=1 --");
    if (response.data.includes('error')) {
      console.log('SQL Injection ditemukan!');
    } else {
      console.log('SQL Injection tidak ditemukan.');
    }
  } catch (error) {
    console.error(error);
  }
}

// Fungsi untuk Bug Scanner
async function bugScanner(url) {
  try {
    const response = await axios.get(url);
    const $ = cheerio.load(response.data);
    const links = [];

    $('a').each((index, element) => {
      const link = $(element).attr('href');
      if (link) {
        links.push(link);
      }
    });

    for (const link of links) {
      try {
        const response = await axios.get(link);
        if (response.data.includes('error')) {
          console.log(`Bug ditemukan di ${link}`);
        }
      } catch (error) {
        console.error(error);
      }
    }
  } catch (error) {
    console.error(error);
  }
}

// Fungsi utama
async function main() {
  tampilkanAnsiArt();

  const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
  });

  readline.question('Pilih menu: ', async (pilihan) => {
    switch (pilihan) {
      case '1':
        // Web Crawler
        break;
      case '2':
        // SQL Injection Scanner
        break;
      case '3':
        // XSS Scanner
        break;
      case '4':
        // File Inclusion Scanner
        break;
      case '5':
        // John the Ripper
        const passwordFile = await new Promise((resolve) => {
          readline.question('Masukkan password file: ', (passwordFile) => {
            resolve(passwordFile);
          });
        });
        johnTheRipper(passwordFile);
        break;
      case '6':
        // XSS Check Ganas
        const urlXss = await new Promise((resolve) => {
          readline.question('Masukkan URL: ', (url) => {
            resolve(url);
          });
        });
        xssCheckGanas(urlXss);
        break;
      case '7':
        // SQL Mop
        const urlSql = await new Promise((resolve) => {
          readline.question('Masukkan URL: ', (url) => {
            resolve(url);
          });
        });
        sqlMop(urlSql);
        break;
      case '8':
        // Bug Scanner
        const urlBug = await new Promise((resolve) => {
          readline.question('Masukkan URL: ', (url) => {
            resolve(url);
          });
        });
        bugScanner(urlBug);
        break;
      case '9':
        // Keluar
        process.exit(0);
        break;
      default:
        console.log('Pilihan tidak valid!');
    }

    readline.close();
  });
}

main();