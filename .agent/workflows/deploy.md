---
description: Deploy the Agami GenX application to Vercel
---
1. **Verify Build**:
   Run the build command to ensure there are no errors.
   ```bash
   npm run build
   ```

2. **Install Vercel CLI** (if not installed):
   ```bash
   npm install -g vercel
   ```

3. **Login to Vercel**:
   ```bash
   vercel login
   ```

4. **Deploy**:
   Run the deploy command and follow the prompts.
   ```bash
   vercel
   ```
   - Set up and deploy: **Y**
   - Which scope: **[Select your account]**
   - Link to existing project: **N** (unless you already created one)
   - Project Name: **agami-genx**
   - Directory: **./**
   - Settings: **[Default]** (Next.js is automatically detected)

5. **Production Deployment**:
   Once you are happy with the preview URL, deploy to production.
   ```bash
   vercel --prod
   ```
