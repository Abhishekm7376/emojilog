# @abhishekm7376/emojilog 🎉

A fun, emoji-based logging utility with beautiful colors for Node.js and browsers.  
Make your console logs more **readable and enjoyable!** ✨

## 📦 Installation

```bash
npm install @abhishekm7376/emojilog
```

## 🚀 Usage

```ts
import log from "@abhishekm7376/emojilog";

log.success("Success");
log.info("Info");
log.debug("Debug");
log.warn("Warn");
log.error("Error");
```

### 📸 Example Output

![Example Output](./output.png)

## ⚙️ Configuration

You can configure log level and timestamps:

```ts
log.config({
  level: "info",      // 'debug' | 'info' | 'warn' | 'error' | 'silent'
  timestamps: true    // adds timestamps to logs
});
```

## 🧩 Scoped Logs

```ts
const apiLog = log.scope("API");
apiLog.success("Connected!");
apiLog.error("Request failed");
```

---

💡 Perfect for projects where boring logs just won’t do 😎
