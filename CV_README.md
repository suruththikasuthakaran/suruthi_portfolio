# CV PDF Integration Guide

To create a downloadable PDF from your CV:

## Option 1: Use the CV Viewer (Current Implementation)
1. Visit http://localhost:5173 in your browser
2. Click the "Download CV" button
3. The CV will open in a new tab showing both pages
4. Use your browser's Print function (Ctrl+P / Cmd+P)
5. Select "Save as PDF" as the destination
6. Save the PDF

## Option 2: Create PDF Manually (One-time setup)
1. Visit http://localhost:5173/cv.html in your browser
2. Press Ctrl+P (Windows) or Cmd+P (Mac)
3. Choose "Save as PDF"
4. Save the file as `Suruththika_Suthakaran_CV.pdf`
5. Place the PDF in `c:\project\Portfolio\career-creations-lab\public\Suruththika_Suthakaran_CV.pdf`
6. Update the download link in Hero.tsx to:
   ```tsx
   <a href="/Suruththika_Suthakaran_CV.pdf" download="Suruththika_Suthakaran_CV.pdf">
   ```

## Option 3: Online PDF Converter
1. Use a free online tool like:
   - [iLovePDF](https://www.ilovepdf.com/jpg_to_pdf)
   - [Adobe Express](https://www.adobe.com/express/feature/image/convert/jpg-to-pdf)
   - [Smallpdf](https://smallpdf.com/jpg-to-pdf)
2. Upload cv-page-1.png and cv-page-2.png
3. Download the generated PDF
4. Place it in the public folder
5. Update the Hero.tsx link

## Current Implementation
The "Download CV" button currently opens `/cv.html` which displays both CV pages and can be printed to PDF using the browser's built-in functionality.
