/* global window */

(function () {
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function el(id) {
    return document.getElementById(id);
  }

  function valueText(row) {
    if (typeof row.count === "number") {
      return `${row.value}% (${row.count})`;
    }
    return `${row.value}%`;
  }

  function seriesValueText(item) {
    if (item === null || typeof item === "undefined") return "";
    if (typeof item === "object") {
      if (typeof item.count === "number") return `${item.value}% (${item.count})`;
      return `${item.value}%`;
    }
    return `${item}%`;
  }

  function seriesValue(item) {
    if (item === null || typeof item === "undefined") return null;
    if (typeof item === "object") return item.value;
    return item;
  }

  function chartFooter(config) {
    return config.note ? `<p class="chart-note">${escapeHtml(config.note)}</p>` : "";
  }

  function renderKpis(id, items) {
    var target = el(id);
    if (!target) return;
    target.innerHTML = items.map(function (item) {
      return `
        <article class="kpi-card">
          <strong>${escapeHtml(item.value)}${item.n ? ` <small class="kpi-n">(n=${escapeHtml(item.n)})</small>` : ""}</strong>
          <span>${escapeHtml(item.label)}</span>
          ${item.note ? `<small>${escapeHtml(item.note)}</small>` : ""}
        </article>
      `;
    }).join("");
  }

  function renderInlineKpi(id, items) {
    var target = el(id);
    if (!target) return;
    target.innerHTML = items.map(function (item) {
      return `
        <div class="inline-kpi">
          <strong>${escapeHtml(item.value)}${item.n ? ` <small class="kpi-n">(n=${escapeHtml(item.n)})</small>` : ""}</strong>
          <span>${escapeHtml(item.label)}</span>
          ${item.note ? `<small>${escapeHtml(item.note)}</small>` : ""}
        </div>
      `;
    }).join("");
  }

  function chartHeader(config) {
    return `
      <h3 class="chart-title">${escapeHtml(config.title || "")}</h3>
      ${config.subtitle ? `<p class="chart-subtitle">${escapeHtml(config.subtitle)}</p>` : ""}
    `;
  }

  function percentAxis() {
    return `
      <div class="percent-axis" aria-hidden="true">
        <span>0%</span>
        <span>25%</span>
        <span>50%</span>
        <span>75%</span>
        <span>100%</span>
      </div>
    `;
  }

  function renderHorizontalBars(id, config) {
    var target = el(id);
    if (!target) return;
    var max = config.max || 100;
    var rows = config.rows.map(function (row) {
      var width = Math.max(2, Math.round((row.value / max) * 100));
      var barColor = row.color || window.LDM_DATA.colors.teal;
      return `
        <div class="bar-row">
          <div class="bar-label">${escapeHtml(row.label)}</div>
          <div class="bar-measure">
            <div class="bar-track" style="--value:${width}%">
              <div class="bar-fill" style="width:${width}%; background:${barColor}"></div>
            </div>
            <span class="bar-value">${escapeHtml(valueText(row))}</span>
          </div>
        </div>
      `;
    }).join("");
    target.innerHTML = `<div class="bar-chart">${chartHeader(config)}${rows}${percentAxis()}${chartFooter(config)}</div>`;
  }

  function renderGroupedBars(id, config) {
    var target = el(id);
    if (!target) return;
    var max = config.max || 100;
    var rows = config.rows.map(function (row) {
      var bars = row.values.map(function (rawValue, index) {
        var series = config.series[index];
        var value = seriesValue(rawValue);
        if (value === null) {
          return "";
        }
        var width = Math.max(2, Math.round((value / max) * 100));
        return `
          <div class="mini-bar">
            <span>${escapeHtml(series.label)}</span>
            <div class="mini-track">
              <div class="mini-fill" style="width:${width}%; background:${series.color}"></div>
            </div>
            <strong>${escapeHtml(seriesValueText(rawValue))}</strong>
          </div>
        `;
      }).join("");
      return `
        <div class="group-row">
          <div class="group-label">${escapeHtml(row.label)}</div>
          <div class="group-bars">${bars}</div>
        </div>
      `;
    }).join("");
    target.innerHTML = `
      <div class="grouped-chart">
        ${chartHeader(config)}
        ${rows}
        ${percentAxis()}
        ${legend(config.series)}
        ${chartFooter(config)}
      </div>
    `;
  }

  function renderLollipop(id, config) {
    var target = el(id);
    if (!target) return;
    var max = config.max || 100;
    var rows = config.rows.map(function (row) {
      var width = Math.max(2, Math.round((row.value / max) * 100));
      var color = row.color || window.LDM_DATA.colors.teal;
      return `
        <div class="lollipop-row">
          <div class="lollipop-label">${escapeHtml(row.label)}</div>
          <div class="lollipop-measure">
            <div class="lollipop-line"></div>
            <div class="lollipop-fill" style="width:${width}%; background:${color}"></div>
            <span class="lollipop-dot" style="left:${width}%; background:${color}"></span>
            <span class="lollipop-value">${escapeHtml(valueText(row))}</span>
          </div>
        </div>
      `;
    }).join("");
    target.innerHTML = `<div class="lollipop-chart">${chartHeader(config)}${rows}${percentAxis()}${chartFooter(config)}</div>`;
  }

  function renderDotComparison(id, config) {
    var target = el(id);
    if (!target) return;
    var max = config.max || 100;
    var rows = config.rows.map(function (row) {
      var points = row.values.map(function (value, index) {
        var series = config.series[index];
        var numericValue = seriesValue(value);
        var left = Math.max(0, Math.min(100, Math.round((numericValue / max) * 100)));
        var labelTop = index % 2 === 0 ? "calc(50% - 23px)" : "calc(50% - 43px)";
        return `
          <span class="dot-point" style="left:${left}%; background:${series.color}" title="${escapeHtml(series.label)} ${escapeHtml(seriesValueText(value))}"></span>
          <span class="dot-value" style="left:${left}%; top:${labelTop}">${escapeHtml(seriesValueText(value))}</span>
        `;
      }).join("");
      var numericValues = row.values.map(seriesValue);
      var min = Math.min.apply(null, numericValues);
      var maxValue = Math.max.apply(null, numericValues);
      var left = Math.round((min / max) * 100);
      var width = Math.max(1, Math.round(((maxValue - min) / max) * 100));
      return `
        <div class="dot-row">
          <div class="dot-label">${escapeHtml(row.label)}</div>
          <div class="dot-measure">
            <div class="dot-baseline"></div>
            <span class="dot-connector" style="left:${left}%; width:${width}%"></span>
            ${points}
          </div>
        </div>
      `;
    }).join("");
    target.innerHTML = `
      <div class="dot-chart">
        ${chartHeader(config)}
        ${rows}
        ${percentAxis()}
        ${legend(config.series)}
        ${chartFooter(config)}
      </div>
    `;
  }

  function legend(items) {
    return `
      <div class="legend">
        ${items.map(function (item) {
          return `
            <span class="legend-item">
              <span class="swatch" style="background:${item.color}"></span>
              ${escapeHtml(item.label)}
            </span>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderStackedLikert(id, config, segments) {
    var target = el(id);
    if (!target) return;
    var rows = config.rows.map(function (row) {
      var pieces = row.values.map(function (value, index) {
        var segment = segments[index];
        return `
          <div class="stack-segment ${segment.dark ? "dark" : ""}" style="width:${seriesValue(value)}%; background:${segment.color}">
            ${seriesValue(value) >= 5 ? escapeHtml(seriesValueText(value)) : ""}
          </div>
        `;
      }).join("");
      return `
        <div class="stacked-row">
          <div class="stacked-label">${escapeHtml(row.label)}</div>
          <div class="stacked-bar">${pieces}</div>
        </div>
      `;
    }).join("");
    target.innerHTML = `
      <div class="stacked-chart">
        ${chartHeader(config)}
        ${rows}
        ${legend(segments)}
        ${chartFooter(config)}
      </div>
    `;
  }

  function renderLikertComparison(id, config, segments) {
    var target = el(id);
    if (!target) return;
    var rows = config.rows.map(function (row) {
      var yearBars = row.years.map(function (yearData) {
        var pieces = yearData.values.map(function (value, index) {
          var segment = segments[index];
          return `
          <div class="stack-segment ${segment.dark ? "dark" : ""}" style="width:${seriesValue(value)}%; background:${segment.color}">
              ${seriesValue(value) >= 5 ? escapeHtml(seriesValueText(value)) : ""}
            </div>
          `;
        }).join("");
        return `
          <div class="likert-year-row">
            <div class="likert-year">${escapeHtml(yearData.year)}</div>
            <div class="stacked-bar">${pieces}</div>
          </div>
        `;
      }).join("");
      return `
        <div class="likert-comparison-row">
          <div class="stacked-label">${escapeHtml(row.label)}</div>
          <div class="likert-year-bars">${yearBars}</div>
        </div>
      `;
    }).join("");
    target.innerHTML = `
      <div class="stacked-chart">
        ${chartHeader(config)}
        ${rows}
        ${legend(segments)}
        ${chartFooter(config)}
      </div>
    `;
  }

  function renderDonut(id, config) {
    var target = el(id);
    if (!target) return;
    var current = 0;
    var labelCurrent = 0;
    var stops = config.segments.map(function (segment) {
      var start = current;
      current += segment.value * 3.6;
      return `${segment.color} ${start}deg ${current}deg`;
    }).join(", ");
    var labels = config.segments.map(function (segment) {
      var mid = labelCurrent + (segment.value * 1.8);
      labelCurrent += segment.value * 3.6;
      var radians = mid * Math.PI / 180;
      var x = 50 + Math.sin(radians) * 34;
      var y = 50 - Math.cos(radians) * 34;
      return `
        <span class="donut-label" style="left:${x}%; top:${y}%">
          ${escapeHtml(seriesValueText(segment))}
        </span>
      `;
    }).join("");
    target.innerHTML = `
      <div class="donut-chart">
        ${chartHeader(config)}
        <div class="donut-layout">
          <div class="donut-wrap">
            <div class="donut" style="background: conic-gradient(${stops})">
              <div class="donut-center">${escapeHtml(config.center || "")}</div>
            </div>
            ${labels}
          </div>
          <div class="donut-legend">
            ${config.segments.map(function (segment) {
              return `
                <div class="legend-item">
                  <span class="swatch" style="background:${segment.color}"></span>
                  ${escapeHtml(segment.label)}
                </div>
              `;
            }).join("")}
          </div>
        </div>
        ${chartFooter(config)}
      </div>
    `;
  }

  function renderTreemap(id, config) {
    var target = el(id);
    if (!target) return;
    var tiles = config.rows.map(function (row) {
      var basis = Math.max(18, row.value * 1.45);
      return `
        <div class="treemap-tile" style="--basis:${basis}%; background:${row.color || window.LDM_DATA.colors.tealSoft}" title="${escapeHtml(row.label)} ${escapeHtml(valueText(row))}">
          <strong>${escapeHtml(row.label)}</strong>
          <span>${escapeHtml(valueText(row))}</span>
        </div>
      `;
    }).join("");
    target.innerHTML = `
      <div class="treemap-chart">
        ${chartHeader(config)}
        <div class="treemap">${tiles}</div>
        ${chartFooter(config)}
      </div>
    `;
  }

  function heatColor(value, total) {
    if (total) return "#ffffff";
    var clamped = Math.max(0, Math.min(75, value));
    var alpha = 0.16 + (clamped / 75) * 0.58;
    return `rgba(52, 103, 118, ${alpha.toFixed(2)})`;
  }

  function renderHeatmap(id, config) {
    var target = el(id);
    if (!target) return;
    var header = config.columns.map(function (column) {
      return `<th scope="col">${escapeHtml(column)}</th>`;
    }).join("");
    var rows = config.rows.map(function (row) {
      var cells = row.values.map(function (value, index) {
        var total = row.total || config.columns[index] === "Grand Total";
        return `<td class="${total ? "heat-total" : ""}" style="background:${heatColor(value, total)}">${escapeHtml(value)}%</td>`;
      }).join("");
      return `
        <tr class="${row.total ? "heat-grand-total" : ""}">
          <th scope="row">${escapeHtml(row.label)}</th>
          ${cells}
        </tr>
      `;
    }).join("");
    target.innerHTML = `
      <div class="heatmap-chart">
        ${chartHeader(config)}
        <div class="heatmap-scroll">
          <table class="heatmap-table">
            <thead><tr><th></th>${header}</tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
        ${chartFooter(config)}
      </div>
    `;
  }

  function renderDifferenceTable(id, config) {
    var target = el(id);
    if (!target) return;
    var rows = config.rows.map(function (row, index) {
      return `
        <tr class="${row.highlight ? "difference-highlight" : ""}">
          <td class="difference-question">${index === 0 ? escapeHtml(config.question) : ""}</td>
          <td>${escapeHtml(row.label)}</td>
          <td>${escapeHtml(row.y2024)}</td>
          <td>${escapeHtml(row.y2025)}</td>
          <td>${row.y2026 ? escapeHtml(row.y2026) : ""}</td>
          <td>${row.trend === "na" ? '<span class="trend-na">--</span>' : `<span class="triangle ${row.trend === "down" ? "down" : "up"}" aria-label="${row.trend === "down" ? "decrease" : "increase"}"></span>`}</td>
        </tr>
      `;
    }).join("");
    target.innerHTML = `
      <div class="difference-chart">
        ${chartHeader(config)}
        <div class="difference-scroll">
          <table class="difference-table">
            <thead>
              <tr>
                <th></th>
                <th></th>
                <th>2024</th>
                <th>2025</th>
                <th>2026</th>
                <th>2025-2026</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderHexTiles(id, config) {
    var target = el(id);
    if (!target) return;
    var max = Math.max.apply(null, config.rows);
    var tiles = config.rows.map(function (value, index) {
      var intensity = value / max;
      var color = intensity > 0.72 ? "#346776" : intensity > 0.46 ? "#86aab4" : intensity > 0.18 ? "#dce6e9" : "#eef2f3";
      return `<span class="hex-tile" style="background:${color}" aria-label="State tile ${index + 1}, ${value} respondents">${escapeHtml(value)}</span>`;
    }).join("");
    target.innerHTML = `
      <div class="hex-chart">
        ${chartHeader(config)}
        <div class="hex-map">${tiles}</div>
        ${chartFooter(config)}
      </div>
    `;
  }

  function renderSlope(id, config) {
    var target = el(id);
    if (!target) return;
    var width = 640;
    var height = 260;
    var pad = { top: 28, right: 92, bottom: 36, left: 64 };
    var values = [];
    config.lines.forEach(function (line) {
      line.points.forEach(function (point) { values.push(point.value); });
    });
    var min = Math.max(0, Math.min.apply(null, values) - 5);
    var max = Math.max.apply(null, values) + 8;
    var x = function (year) {
      var index = config.years.indexOf(year);
      var span = width - pad.left - pad.right;
      return pad.left + (span * index / Math.max(1, config.years.length - 1));
    };
    var y = function (value) {
      var span = height - pad.top - pad.bottom;
      return pad.top + (max - value) * span / Math.max(1, max - min);
    };
    var lines = config.lines.map(function (line, lineIndex) {
      var points = line.points.map(function (point) {
        return [x(point.year), y(point.value), point];
      });
      var polyline = points.map(function (point) { return `${point[0]},${point[1]}`; }).join(" ");
      var labels = points.map(function (point, index) {
        var anchor = index === points.length - 1 ? "start" : "end";
        var dx = index === points.length - 1 ? 6 : -6;
        var label = `${point[2].value}% (${point[2].count})`;
        var dy = lineIndex * 2;
        return `<text class="slope-label" x="${point[0] + dx}" y="${point[1] + dy}" text-anchor="${anchor}">${escapeHtml(label)}</text>`;
      }).join("");
      return `
        <polyline fill="none" stroke="${line.color}" stroke-width="3" points="${polyline}"></polyline>
        ${points.map(function (point) {
          return `<circle cx="${point[0]}" cy="${point[1]}" r="4" fill="${line.color}"></circle>`;
        }).join("")}
        ${labels}
      `;
    }).join("");
    var years = config.years.map(function (year) {
      return `<text class="slope-year" x="${x(year)}" y="${height - 8}" text-anchor="middle">${year}</text>`;
    }).join("");
    target.innerHTML = `
      <div class="slope-chart">
        ${chartHeader(config)}
        <svg class="slope-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeHtml(config.title)}">
          <line class="slope-axis" x1="${pad.left}" x2="${width - pad.right}" y1="${height - pad.bottom}" y2="${height - pad.bottom}"></line>
          ${lines}
          ${years}
        </svg>
        ${legend(config.lines)}
      </div>
    `;
  }

  window.LDMCharts = {
    renderKpis: renderKpis,
    renderInlineKpi: renderInlineKpi,
    renderHorizontalBars: renderHorizontalBars,
    renderGroupedBars: renderGroupedBars,
    renderLollipop: renderLollipop,
    renderDotComparison: renderDotComparison,
    renderStackedLikert: renderStackedLikert,
    renderLikertComparison: renderLikertComparison,
    renderDonut: renderDonut,
    renderTreemap: renderTreemap,
    renderHeatmap: renderHeatmap,
    renderDifferenceTable: renderDifferenceTable,
    renderHexTiles: renderHexTiles,
    renderSlope: renderSlope
  };
}());
