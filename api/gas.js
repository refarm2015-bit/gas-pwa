export default async function handler(req, res) {
  const { action, osnm, id } = req.query;
  const apiKey = process.env.OPINET_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'Vercel 환경변수(OPINET_API_KEY)가 설정되지 않았습니다.' });
  }

  let url = '';
  if (action === 'search') {
    if (!osnm) return res.status(400).json({ error: '검색할 주유소 이름(osnm)이 필요합니다.' });
    url = `https://www.opinet.co.kr/api/searchByName.do?code=${encodeURIComponent(apiKey)}&out=json&osnm=${encodeURIComponent(osnm)}`;
  } else if (action === 'detail') {
    if (!id) return res.status(400).json({ error: '주유소 코드(id)가 필요합니다.' });
    url = `https://www.opinet.co.kr/api/detailById.do?code=${encodeURIComponent(apiKey)}&out=json&id=${encodeURIComponent(id)}`;
  } else {
    return res.status(400).json({ error: '지원하지 않는 요청(action)입니다.' });
  }

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: '오피넷 API 호출 실패', detail: err.message });
  }
}