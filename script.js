// Fade in animation for cards on scroll
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.fade-in');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => observer.observe(card));

    initNumberLines();
    initCanvasAnimations();
});

// ------------- Section 2: Variance Calculator -------------
function initNumberLines() {
    // Low Variance (50, 50, 50)
    const nlLow = document.getElementById('nl-low');
    const nlHigh = document.getElementById('nl-high');
    
    // Draw Low
    nlLow.innerHTML = `
        <div class="nl-mean" style="left: 50%;"></div>
        <div class="nl-point" style="left: 50%;"></div>
        <div class="nl-label" style="left: 50%; bottom: 25px;">50 (x5)</div>
    `;

    // Draw High (10, 30, 50, 70, 90) mapped to 10-90% width
    const highVals = [10, 30, 50, 70, 90];
    let highHTML = `<div class="nl-mean" style="left: 50%;"></div>`;
    highVals.forEach(v => {
        highHTML += `<div class="nl-point" style="left: ${v}%;"></div>`;
        highHTML += `<div class="nl-label" style="left: ${v}%; bottom: 25px;">${v}</div>`;
    });
    nlHigh.innerHTML = highHTML;
}

const calcVarBtn = document.getElementById('calc-var-btn');
const varSteps = document.getElementById('var-steps');

calcVarBtn.addEventListener('click', () => {
    varSteps.style.display = 'block';
    
    let html = `<div style="background:#eff6ff; padding:10px; border-radius:6px; margin-bottom:10px; border-left:3px solid #2563eb;">`;
    html += `<strong>Sample Variance Formula:</strong><br>`;
    html += `<span style="font-family:serif; font-size:1.1rem; color:#2563eb;">s² = Σ(xᵢ - x̄)² / (n - 1)</span><br>`;
    html += `<em>Note: Covariance of a variable with itself: Cov(X,X) = Var(X)</em>`;
    html += `</div>`;
    html += `<strong>Step 1: Calculate Mean (x̄)</strong><br>`;
    html += `Mean = (2+4+6) / 3 = 4<br><br>`;
    html += `<strong>Step 2: Subtract Mean and Square (xᵢ - x̄)²</strong><br>`;
    html += `(2 - 4)² = (-2)² = 4<br>`;
    html += `(4 - 4)² = (0)² = 0<br>`;
    html += `(6 - 4)² = (2)² = 4<br><br>`;
    html += `<strong>Step 3: Average of Squares (Variance)</strong><br>`;
    html += `Σ = 4 + 0 + 4 = 8<br>`;
    html += `Variance = 8 / (3-1) = <strong>4</strong><br>`;
    
    varSteps.innerHTML = html;
    calcVarBtn.style.display = 'none';
});

// ------------- Section 5: Standardization -------------
const calcMeanBtn = document.getElementById('calc-mean-btn');
const meanX1Text = document.getElementById('mean-x1');
const meanX2Text = document.getElementById('mean-x2');
const centerAnimControls = document.getElementById('center-anim-controls');
const centeredDataSection = document.getElementById('centered-data-section');
const centeredTableBody = document.getElementById('centered-table-body');

calcMeanBtn.addEventListener('click', () => {
    meanX1Text.textContent = "4";
    meanX2Text.textContent = "3";
    
    let rows = `
        <tr><td>A</td><td>2 - 4 = <strong>-2</strong></td><td>1 - 3 = <strong>-2</strong></td></tr>
        <tr><td>B</td><td>4 - 4 = <strong>0</strong></td><td>3 - 3 = <strong>0</strong></td></tr>
        <tr><td>C</td><td>6 - 4 = <strong>2</strong></td><td>5 - 3 = <strong>2</strong></td></tr>
    `;
    centeredTableBody.innerHTML = rows;
    centeredDataSection.classList.remove('hidden');
    centerAnimControls.classList.remove('hidden');
    calcMeanBtn.style.display = 'none';
});

// ------------- Covariance Matrix Button -------------
document.getElementById('calc-cov-btn').addEventListener('click', (e) => {
    document.getElementById('cov-result').classList.remove('hidden');
    
    const covSteps = document.getElementById('cov-steps');
    if (covSteps) {
        let html = `<strong>1. Centered Data (from Step 1):</strong><br>`;
        html += `Student A: X1 = -2, X2 = -2<br>`;
        html += `Student B: X1 = 0, X2 = 0<br>`;
        html += `Student C: X1 = 2, X2 = 2<br><br>`;
        
        html += `<strong>2. Calculate Var(X1) = Σ(X1²) / (n-1)</strong><br>`;
        html += `( (-2)² + 0² + 2² ) / 2<br>`;
        html += `= (4 + 0 + 4) / 2 = 8 / 2 = <strong>4</strong><br><br>`;

        html += `<strong>3. Calculate Var(X2) = Σ(X2²) / (n-1)</strong><br>`;
        html += `( (-2)² + 0² + 2² ) / 2<br>`;
        html += `= (4 + 0 + 4) / 2 = 8 / 2 = <strong>4</strong><br><br>`;

        html += `<strong>4. Calculate Cov(X1, X2) = Σ(X1 × X2) / (n-1)</strong><br>`;
        html += `( (-2 × -2) + (0 × 0) + (2 × 2) ) / 2<br>`;
        html += `= (4 + 0 + 4) / 2 = 8 / 2 = <strong>4</strong><br>`;
        
        covSteps.innerHTML = html;
        covSteps.style.display = 'block';
    }

    e.target.style.display = 'none';
});

// ------------- Eigenvalues Calculator -------------
const calcEigenBtn = document.getElementById('calc-eigen-btn');
if (calcEigenBtn) {
    calcEigenBtn.addEventListener('click', (e) => {
        document.getElementById('eigen-result').classList.remove('hidden');
        
        const eigenSteps = document.getElementById('eigen-steps');
        if (eigenSteps) {
            let html = `<strong>1. Set up the Characteristic Equation: det(A - λI) = 0</strong><br>`;
            html += `Where A is the Covariance Matrix, and I is the Identity Matrix.<br><br>`;
            
            html += `<strong>2. Define Identity Matrix (I):</strong><br>`;
            html += `| 1 &nbsp;&nbsp; 0 |<br>`;
            html += `| 0 &nbsp;&nbsp; 1 |<br><br>`;

            html += `<strong>3. Compute (A - λI):</strong><br>`;
            html += `| 4 - λ &nbsp;&nbsp; 4 |<br>`;
            html += `| &nbsp;&nbsp; 4 &nbsp;&nbsp;&nbsp; 4 - λ | = 0<br><br>`;

            html += `<strong>4. Calculate the Determinant:</strong><br>`;
            html += `(4 - λ)(4 - λ) - (4 × 4) = 0<br>`;
            html += `(16 - 8λ + λ²) - 16 = 0<br>`;
            html += `λ² - 8λ = 0<br><br>`;

            html += `<strong>5. Solve for λ (Eigenvalues):</strong><br>`;
            html += `λ(λ - 8) = 0<br>`;
            html += `Therefore, <strong>λ₁ = 8</strong> and <strong>λ₂ = 0</strong>.<br>`;
            
            eigenSteps.innerHTML = html;
            eigenSteps.style.display = 'block';
        }

        e.target.style.display = 'none';
    });
}

// ------------- Explained Variance Button -------------
const calcExpVarBtn = document.getElementById('calc-exp-var-btn');
if (calcExpVarBtn) {
    calcExpVarBtn.addEventListener('click', (e) => {
        document.getElementById('exp-var-steps').classList.remove('hidden');
        e.target.style.display = 'none';
    });
}

// ------------- Eigenvectors Calculator -------------
const calcEigenvecBtn = document.getElementById('calc-eigenvec-btn');
if (calcEigenvecBtn) {
    calcEigenvecBtn.addEventListener('click', (e) => {
        document.getElementById('eigenvec-result').classList.remove('hidden');
        
        const eigenvecSteps = document.getElementById('eigenvec-steps');
        if (eigenvecSteps) {
            let html = `<strong>1. Substitute λ = 8 into (A - λI):</strong><br>`;
            html += `| 4 - 8 &nbsp;&nbsp; 4 |<br>`;
            html += `| &nbsp;&nbsp; 4 &nbsp;&nbsp;&nbsp; 4 - 8 |<br><br>`;

            html += `Which simplifies to:<br>`;
            html += `| -4 &nbsp;&nbsp; 4 |<br>`;
            html += `| &nbsp; 4 &nbsp; -4 |<br><br>`;

            html += `<strong>2. Set up the system of equations (A - λI)v = 0:</strong><br>`;
            html += `Let v = [x, y]<br>`;
            html += `-4x + 4y = 0<br>`;
            html += `&nbsp; 4x - 4y = 0<br><br>`;

            html += `<strong>3. Solve for x and y:</strong><br>`;
            html += `From the first equation: -4x = -4y &rarr; <strong>x = y</strong><br>`;
            html += `So any vector where x = y is an eigenvector for λ = 8. Let's pick <strong>v = (1, 1)</strong>.<br><br>`;

            html += `<strong>4. Normalize the vector to unit length (length = 1):</strong><br>`;
            html += `The formula for vector length (magnitude) is <strong>||v|| = √(x² + y²)</strong><br>`;
            html += `Length of v(1, 1) = √(1² + 1²) = <strong>√2</strong><br><br>`;
            html += `To normalize, divide each component by the length:<br>`;
            html += `Normalized v = ( 1 / √2, 1 / √2 )<br>`;
            html += `<em>Note: 1/√2 ≈ 0.707</em><br>`;
            
            eigenvecSteps.innerHTML = html;
            eigenvecSteps.style.display = 'block';
        }

        e.target.style.display = 'none';
    });
}

// ------------- Analogy Note Button -------------
const showNoteBtn = document.getElementById('show-note-btn');
if (showNoteBtn) {
    showNoteBtn.addEventListener('click', (e) => {
        const noteDiv = document.getElementById('analogy-note');
        if (noteDiv.classList.contains('hidden')) {
            noteDiv.classList.remove('hidden');
            e.target.innerHTML = '💡 Hide Note on Information Loss';
        } else {
            noteDiv.classList.add('hidden');
            e.target.innerHTML = '💡 Show Note on Information Loss';
        }
    });
}

// ------------- Python Code Runner -------------
document.getElementById('run-python-btn').addEventListener('click', () => {
    const out = document.getElementById('python-output');
    out.classList.remove('hidden');
    out.innerHTML = "";
    document.getElementById('run-python-btn').style.display = 'none';
    
    let logs = [
        "> Loading dataset...",
        "> Shape: (3, 2)",
        "> Standardizing data...",
        "> Means centered to ≈ 0",
        "> Computing PCA...",
        "> Found 1 principal component.",
        "> Transforming data...",
        "> EV Ratio: [1.0]",
        "> Cumulative Variance: [1.0]",
        "> Reconstruction MSE: 0.0000",
        "> Data successfully reduced from 2D to 1D!"
    ];

    let i = 0;
    function typeLine() {
        if (i < logs.length) {
            out.innerHTML += logs[i] + "<br>";
            i++;
            setTimeout(typeLine, 400); // 400ms per line
        }
    }
    typeLine();
});

// ------------- Canvas Graph Utilities -------------
function drawAxes(ctx, width, height, ox, oy, drawGrid=false, color="#cbd5e1") {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    
    if (drawGrid) {
        ctx.strokeStyle = "#f1f5f9";
        for(let x=0; x<width; x+=40) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
        for(let y=0; y<height; y+=40) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
        ctx.stroke();
        ctx.beginPath();
        ctx.strokeStyle = color;
    }

    // X axis
    ctx.moveTo(0, oy); ctx.lineTo(width, oy);
    // Y axis
    ctx.moveTo(ox, 0); ctx.lineTo(ox, height);
    ctx.stroke();
}

function drawPoint(ctx, x, y, color="#2563eb", radius=6) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI*2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "white";
    ctx.lineWidth = 2;
    ctx.stroke();
}

// ------------- All Canvas Visualizations -------------
function initCanvasAnimations() {
    // 1. Intuition Canvas (Math vs Physics)
    const cIntuition = document.getElementById('pca-intuition-canvas');
    if(cIntuition) {
        const ctxInt = cIntuition.getContext('2d');
        const cw = cIntuition.width, ch = cIntuition.height;
        const ox = cw / 2, oy = ch / 2;
        
        const pts = [];
        // Generate correlated points
        for(let i=0; i<30; i++) {
            let x = (Math.random() - 0.5) * 200;
            let y = x * 0.8 + (Math.random() - 0.5) * 40; 
            pts.push({x: x, y: y});
        }

        function drawIntuition(showPCA=false) {
            ctxInt.clearRect(0, 0, cw, ch);
            drawAxes(ctxInt, cw, ch, ox, oy, true);
            
            ctxInt.font = "bold 14px Inter";
            ctxInt.fillStyle = "#64748b";
            ctxInt.fillText("Math Score (x)", cw - 120, oy - 10);
            ctxInt.fillText("Physics (y)", ox + 10, 20);

            pts.forEach(p => drawPoint(ctxInt, ox + p.x, oy - p.y, "#94a3b8", 4));

            if(showPCA) {
                ctxInt.save();
                ctxInt.translate(ox, oy);
                let angle = Math.atan(0.8);
                ctxInt.rotate(-angle); // rotate axes backward to align with line
                
                // Draw PC1 (Red)
                ctxInt.strokeStyle = "#ef4444";
                ctxInt.lineWidth = 3;
                ctxInt.beginPath();
                ctxInt.moveTo(-150, 0); ctxInt.lineTo(150, 0);
                ctxInt.stroke();
                
                // Draw PC2 (Green)
                ctxInt.strokeStyle = "#22c55e";
                ctxInt.lineWidth = 2;
                ctxInt.setLineDash([5, 5]);
                ctxInt.beginPath();
                ctxInt.moveTo(0, -60); ctxInt.lineTo(0, 60);
                ctxInt.stroke();
                ctxInt.setLineDash([]);
                
                ctxInt.font = "bold 14px Inter";
                ctxInt.fillStyle = "#ef4444";
                ctxInt.fillText("PC1 (Science Ability)", 10, -10);
                
                ctxInt.restore();
            }
        }
        drawIntuition();
        document.getElementById('animate-axes-btn').addEventListener('click', (e) => {
            drawIntuition(true);
            e.target.style.display = 'none';
        });
    }

    // 2. Scatter Dataset Canvas (2,1), (4,3), (6,5)
    const cScat = document.getElementById('scatter-dataset-canvas');
    if(cScat) {
        const ctxScat = cScat.getContext('2d');
        const scw = cScat.width, sch = cScat.height;
        ctxScat.clearRect(0,0,scw,sch);
        drawAxes(ctxScat, scw, sch, 30, sch-30, true);
        
        ctxScat.font = "12px Inter";
        ctxScat.fillStyle = "#64748b";
        ctxScat.fillText("Study Hours", scw - 80, sch - 10);
        ctxScat.fillText("Practice", 5, 15);

        const sc = 30; // 30px per unit
        const ox = 30, oy = sch - 30;
        
        drawPoint(ctxScat, ox + 2*sc, oy - 1*sc, "#2563eb", 7);
        drawPoint(ctxScat, ox + 4*sc, oy - 3*sc, "#2563eb", 7);
        drawPoint(ctxScat, ox + 6*sc, oy - 5*sc, "#2563eb", 7);

        ctxScat.fillStyle = "#0f172a";
        ctxScat.font = "bold 13px Inter";
        ctxScat.fillText("A (2,1)", ox + 2*sc - 45, oy - 1*sc - 5);
        ctxScat.fillText("B (4,3)", ox + 4*sc - 45, oy - 3*sc - 5);
        ctxScat.fillText("C (6,5)", ox + 6*sc - 45, oy - 5*sc - 5);
    }

    // 3. Centering Canvas Animation
    const cCent = document.getElementById('centering-canvas');
    if(cCent) {
        const ctxCent = cCent.getContext('2d');
        const ccw = cCent.width, cch = cCent.height;
        let animProgress = 0;

        function drawCentering() {
            ctxCent.clearRect(0,0,ccw,cch);
            const originX = ccw/2 - 100;
            const originY = cch/2 + 50;
            
            // Global Cross (Centered Origin 0,0)
            drawAxes(ctxCent, ccw, cch, ccw/2, cch/2, false, "#e2e8f0"); 
            
            // Original axes
            ctxCent.strokeStyle = "#94a3b8"; 
            ctxCent.setLineDash([5, 5]);
            drawAxes(ctxCent, ccw, cch, originX, originY, false, "#94a3b8"); 
            ctxCent.setLineDash([]);

            const pts = [{x:2,y:1,l:'A'}, {x:4,y:3,l:'B'}, {x:6,y:5,l:'C'}];
            const scale = 30;
            const meanX = 4, meanY = 3;

            // Compute current point positions for animation
            pts.forEach(p => {
                let startX = originX + p.x * scale;
                let startY = originY - p.y * scale;
                let endX = ccw/2 + (p.x - meanX) * scale;
                let endY = cch/2 - (p.y - meanY) * scale;

                let curX = startX + (endX - startX) * animProgress;
                let curY = startY + (endY - startY) * animProgress;

                drawPoint(ctxCent, curX, curY, "#2563eb", 7);
                ctxCent.fillStyle = "#0f172a";
                ctxCent.font = "bold 14px Inter";
                ctxCent.fillText(p.l, curX - 20, curY - 5);
            });
            
            // Draw Mean Marker translating
            let currMeanX = originX + meanX*scale + (ccw/2 - (originX + meanX*scale))*animProgress;
            let currMeanY = originY - meanY*scale + (cch/2 - (originY - meanY*scale))*animProgress;
            
            drawPoint(ctxCent, currMeanX, currMeanY, "#ef4444", 5);
            ctxCent.fillStyle = "#ef4444";
            ctxCent.fillText("Mean", currMeanX + 10, currMeanY);
        }
        
        drawCentering();

        document.getElementById('animate-center-btn').addEventListener('click', (e) => {
            e.target.style.display = 'none';
            let startTime = null;
            function animate(timestamp) {
                if(!startTime) startTime = timestamp;
                let progress = (timestamp - startTime) / 1500; // 1.5s
                animProgress = Math.min(progress, 1);
                // Ease in out
                animProgress = animProgress * animProgress * (3 - 2 * animProgress);
                drawCentering();
                if(progress < 1) requestAnimationFrame(animate);
            }
            requestAnimationFrame(animate);
        });
    }

    // 4. Pie Chart Base Canvas
    const pieCanvas = document.getElementById('pie-chart-canvas');
    if(pieCanvas) {
        const pCtx = pieCanvas.getContext('2d');
        const cx = pieCanvas.width/2, cy = pieCanvas.height/2;
        pCtx.beginPath();
        pCtx.arc(cx, cy, 80, 0, Math.PI*2);
        pCtx.fillStyle = "#2563eb"; // 100% blue
        pCtx.fill();
        pCtx.fillStyle = "white";
        pCtx.font = "bold 16px Inter";
        pCtx.fillText("PC1: 100%", cx - 40, cy + 6);
    }

    // 5. Rotation Canvas
    const rotC = document.getElementById('rotation-canvas');
    if (rotC) {
        const rotCtx = rotC.getContext('2d');
        const rcw = rotC.width, rch = rotC.height;
        const rox = rcw/2, roy = rch/2;
        let rotAnim = 0;

        function drawRot() {
            rotCtx.clearRect(0,0,rcw,rch);
            drawAxes(rotCtx, rcw, rch, rox, roy, true);

            const pts = [{x:-2,y:-2,l:'A'}, {x:0,y:0,l:'B'}, {x:2,y:2,l:'C'}];
            const scale = 40;

            rotCtx.save();
            rotCtx.translate(rox, roy);
            
            // Target angle for (1,1) is 45 degrees. Canvas Y is down, so -45 deg (-PI/4).
            let targetAngle = -Math.PI/4; 
            rotCtx.rotate(targetAngle * rotAnim); // Rotates the coordinate system

            // Draw axis line representing PC1 aligning
            rotCtx.strokeStyle = `rgba(239, 68, 68, ${rotAnim})`; // red fades in
            rotCtx.lineWidth = 3;
            rotCtx.beginPath(); 
            rotCtx.moveTo(-150, 0); 
            rotCtx.lineTo(150, 0); 
            rotCtx.stroke();
            
            if(rotAnim > 0.1) {
                rotCtx.fillStyle = `rgba(239, 68, 68, ${rotAnim})`;
                rotCtx.font = "bold 14px Inter";
                rotCtx.fillText("PC1", 120, -10);
            }
            rotCtx.restore();

            // Draw points fixed in space
            pts.forEach(p => {
                 let px = rox + p.x * scale;
                 let py = roy - p.y * scale;
                 drawPoint(rotCtx, px, py, "#2563eb", 7);
                 rotCtx.fillStyle="#0f172a";
                 rotCtx.font = "bold 14px Inter";
                 rotCtx.fillText(p.l, px-20, py-5);
            });
        }
        drawRot();

        document.getElementById('animate-rotate-btn').addEventListener('click', (e) => {
            e.target.style.display = 'none';
            let startTime = null;
            function animate(timestamp) {
                if(!startTime) startTime = timestamp;
                let progress = (timestamp - startTime) / 1000;
                rotAnim = Math.min(progress, 1);
                rotAnim = rotAnim * rotAnim * (3 - 2 * rotAnim);
                drawRot();
                if(progress < 1) requestAnimationFrame(animate);
            }
            requestAnimationFrame(animate);
        });
    }

    // 6. Collapse / Projection Canvas
    const colC = document.getElementById('collapse-canvas');
    if(colC) {
        const colCtx = colC.getContext('2d');
        const ccw2 = colC.width, cch2 = colC.height;
        let colAnim = 0;
        
        function drawCollapse() {
            colCtx.clearRect(0,0,ccw2,cch2);
            
            // Draw horizontal line (PC1)
            colCtx.strokeStyle = "#ef4444";
            colCtx.lineWidth = 3;
            colCtx.beginPath();
            colCtx.moveTo(20, cch2/2); 
            colCtx.lineTo(ccw2-20, cch2/2);
            colCtx.stroke();
            
            // A, B, C positions diagonally 
            const p1 = {x: 50, y: cch2/2 - 40};
            const p2 = {x: ccw2/2, y: cch2/2};
            const p3 = {x: ccw2-50, y: cch2/2 + 40};

            // Calculate projection target directly on the PC1 line (same X, just center Y for simple 1D collapse visual)
            let curY1 = p1.y + (cch2/2 - p1.y) * colAnim;
            let curY3 = p3.y + (cch2/2 - p3.y) * colAnim;

            // Draw projection guidelines
            colCtx.strokeStyle = "#94a3b8";
            colCtx.setLineDash([4,4]);
            colCtx.lineWidth = 1;
            colCtx.beginPath();
            colCtx.moveTo(p1.x, p1.y); colCtx.lineTo(p1.x, curY1);
            colCtx.moveTo(p3.x, p3.y); colCtx.lineTo(p3.x, curY3);
            colCtx.stroke();
            colCtx.setLineDash([]);

            // Draw points
            drawPoint(colCtx, p1.x, curY1, "#2563eb", 7);
            drawPoint(colCtx, p2.x, p2.y, "#2563eb", 7);
            drawPoint(colCtx, p3.x, curY3, "#2563eb", 7);
            
            colCtx.fillStyle = "#0f172a";
            colCtx.font = "bold 14px Inter";
            colCtx.fillText("A", p1.x - 5, curY1 - 15);
            colCtx.fillText("B", p2.x - 5, p2.y - 15);
            colCtx.fillText("C", p3.x - 5, curY3 + 20); // render below line
        }
        drawCollapse();

        document.getElementById('collapse-btn').addEventListener('click', (e) => {
            e.target.style.display = 'none';
            let startTime = null;
            function animate(timestamp) {
                if(!startTime) startTime = timestamp;
                let progress = (timestamp - startTime) / 1000;
                colAnim = Math.min(progress, 1);
                colAnim = colAnim * colAnim * (3 - 2 * colAnim);
                drawCollapse();
                if(progress < 1) requestAnimationFrame(animate);
            }
            requestAnimationFrame(animate);
        });
    }

    // 7. Scree Plot
    const scrC = document.getElementById('scree-plot-canvas');
    if(scrC) {
        const sCtx = scrC.getContext('2d');
        const sw = scrC.width, sh = scrC.height;
        drawAxes(sCtx, sw, sh, 50, sh-40, true);
        
        const data = [70, 85, 92, 95, 98, 100];
        sCtx.beginPath();
        sCtx.moveTo(50 + 60, sh-40 - data[0]*1.8);
        
        for(let i=0; i<data.length; i++) {
            let px = 50 + (i+1)*60;
            let py = sh-40 - data[i]*1.8;
            sCtx.lineTo(px, py);
        }
        sCtx.strokeStyle = "#2563eb";
        sCtx.lineWidth = 3;
        sCtx.stroke();

        for(let i=0; i<data.length; i++) {
            let px = 50 + (i+1)*60;
            let py = sh-40 - data[i]*1.8;
            drawPoint(sCtx, px, py, "#1e40af", 6);
            
            sCtx.fillStyle = "#334155";
            sCtx.font = "bold 12px Inter";
            sCtx.fillText("PC" + (i+1), px - 12, sh - 20);
            
            // Tooltip
            sCtx.fillStyle = "#fff";
            sCtx.fillRect(px - 15, py - 30, 35, 20);
            sCtx.strokeStyle = "#cbd5e1";
            sCtx.strokeRect(px - 15, py - 30, 35, 20);

            sCtx.fillStyle = "#0f172a";
            sCtx.fillText(data[i] + "%", px - 10, py - 15);
        }

        sCtx.fillStyle = "#64748b";
        sCtx.save();
        sCtx.translate(20, sh/2 + 60);
        sCtx.rotate(-Math.PI/2);
        sCtx.font = "bold 12px Inter";
        sCtx.fillText("Cumulative Variance (%)", 0, 0);
        sCtx.restore();
    }
}
