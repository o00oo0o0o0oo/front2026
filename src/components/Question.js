import React, { useState } from 'react';
import api, { getErrorMessage } from '../api/client';
import QuestionList from './QuestionList';

function Question() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    content: '',
  });
  const [refreshKey, setRefreshKey] = useState(0);
  const [agree, setAgree] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!agree) {
      alert('개인정보 수집 동의가 필요합니다.');
      return;
    }

    api
      .post('/api/question', formData)
      .then(() => {
        alert('문의가 정상적으로 접수되었습니다.');
        setFormData({
          name: '',
          phone: '',
          email: '',
          content: '',
        });
        setAgree(false);
        setRefreshKey((prev) => prev + 1);
      })
      .catch((err) => {
        alert(getErrorMessage(err, '문의 접수에 실패했습니다.'));
      });
  };

  return (
    <section className="qna_form">
      <form onSubmit={handleSubmit}>
        <div className="contact_title">
          <h3>OPEN CHANNEL</h3>
          <p>문의 내용을 남겨주세요.</p>
        </div>

        <div className="qna">
          <div className="left_form">
            <p>
              <label htmlFor="name">NAME</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="성함"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </p>

            <p>
              <label htmlFor="phone">TEL</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="01000000000"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </p>

            <p>
              <label htmlFor="email">E-MAIL</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="id@email.com"
                value={formData.email}
                onChange={handleChange}
              />
            </p>

            <div className="agree_wrap">
              <input
                type="checkbox"
                id="agree"
                name="agree"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                required
              />
              <label htmlFor="agree">개인정보 수집·이용에 동의합니다.</label>
            </div>
          </div>

          <div className="right_form">
            <label htmlFor="content">MESSAGE</label>
            <textarea
              id="content"
              name="content"
              placeholder="문의 내용을 입력해주세요."
              value={formData.content}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btn transmit_btn">
              TRANSMIT &#8594;
            </button>
          </div>
        </div>
      </form>

      {/* 목록 섹션을 <form> 밖으로 분리 */}
      <QuestionList refreshKey={refreshKey} />
    </section>
  );
}

export default Question;
