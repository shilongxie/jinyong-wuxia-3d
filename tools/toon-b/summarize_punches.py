"""Read-only punch reach candidates from audit_motion bone samples.

Candidates guide frame inspection. They are not automatic proof of strike
count, contact timing, torso balance, fist quality or an approved clip trim.
"""
import argparse, json, math, pathlib


def distance(a, b):
    return math.sqrt(sum((x-y)**2 for x, y in zip(a, b)))


def main():
    p = argparse.ArgumentParser()
    p.add_argument('audit')
    p.add_argument('output')
    args = p.parse_args()
    audit = json.loads(pathlib.Path(args.audit).read_text())
    assert audit.get('auditCompletedWithoutErrors'), 'Complete a real native motion audit first'
    clip = audit['clips'][0]
    rows = clip['samples']
    assert len(rows) >= 5
    duration = rows[-1]['seconds']
    traces, peaks = {}, []
    for side in ['left', 'right']:
        reach = [distance(r['bonePoints'][side+'hand'], r['bonePoints']['spine2']) for r in rows]
        smooth = [sum(reach[max(0,i-1):min(len(reach),i+2)])/len(reach[max(0,i-1):min(len(reach),i+2)]) for i in range(len(reach))]
        traces[side] = [{'seconds': r['seconds'], 'reachMeters': x} for r,x in zip(rows, reach)]
        for i in range(2, len(rows)-2):
            if not (smooth[i] >= smooth[i-1] and smooth[i] > smooth[i+1]):
                continue
            window = [j for j,r in enumerate(rows) if abs(r['seconds']-rows[i]['seconds']) <= .25]
            before = [smooth[j] for j in window if j < i]
            after = [smooth[j] for j in window if j > i]
            prominence = smooth[i] - max(min(before), min(after))
            if prominence >= .025:
                peaks.append({'side':side,'sourceFrame':rows[i]['sourceFrame'],'seconds':rows[i]['seconds'],'reachMeters':reach[i],'localProminenceMeters':prominence,'status':'candidate_requires_visual_confirmation'})
    peaks.sort(key=lambda x: x['seconds'])
    report = {'source':clip['file'],'sourceSHA256':clip['sha256'],'sourceFPS':clip['sourceFPS'],'sourceDurationSeconds':duration,'status':'reach_peak_candidates_only','candidatePunchPeaks':peaks,'traces':traces,'clipTrim':'No trim or three-hit count is certified; inspect each candidate native frame and the fourth-punch startup.','limitations':['Hand-to-chest reach misses some curved hooks and feints.','Adjacent peaks can belong to one strike or recovery.','Actual fist silhouette and support balance require the skinned render.']}
    output=pathlib.Path(args.output);output.parent.mkdir(parents=True,exist_ok=True);output.write_text(json.dumps(report,indent=2))
    width,height=1100,420;min_y=min(p['reachMeters'] for v in traces.values() for p in v)-.02;max_y=max(p['reachMeters'] for v in traces.values() for p in v)+.03
    def xy(sec,value):return 65+sec/max(duration,.01)*1000,350-(value-min_y)/max(.01,max_y-min_y)*275
    svg=[f'<svg width="{width}" height="{height}" xmlns="http://www.w3.org/2000/svg"><rect width="1100" height="420" fill="#f5f0e6"/><text x="25" y="28" font-family="sans-serif" font-size="20">Native punch hand reach — candidates, inspect before choosing first three</text><path d="M65 65 V350 H1065" stroke="#333" fill="none"/>']
    for side,color in [('left','#b22c28'),('right','#22699c')]:
        points=' '.join('%.2f,%.2f'%xy(r['seconds'],r['reachMeters']) for r in traces[side]);svg.append(f'<polyline points="{points}" stroke="{color}" stroke-width="2" fill="none"/>')
        for index,peak in enumerate([p for p in peaks if p['side']==side],1):
            x,y=xy(peak['seconds'],peak['reachMeters']);svg.append(f'<circle cx="{x}" cy="{y}" r="5" fill="{color}"/><text x="{x+6}" y="{y-9}" font-family="sans-serif" font-size="14" fill="{color}">{side[0].upper()}{index} {peak["seconds"]:.3f}s</text>')
    for t in range(math.floor(duration*2)+1):
        sec=t/2;x,_=xy(sec,min_y);svg.append(f'<text x="{x-10}" y="373" font-family="sans-serif" font-size="14">{sec:.1f}</text>')
    svg.append('<text x="65" y="403" font-family="sans-serif" font-size="15">Seconds; red = left wrist, blue = right wrist. Distance is normalized hand-to-chest reach.</text></svg>')
    output.with_suffix('.svg').write_text(''.join(svg));print(json.dumps({'peaks':peaks,'output':str(output)}))


if __name__ == '__main__':
    main()
