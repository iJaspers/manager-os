import json
import tempfile
import unittest
from pathlib import Path
from knowledge_map import resolve, discover, audit_links, MAX_BYTES

HERE = Path(__file__).resolve().parent
RAW = (HERE / 'topics.json').read_bytes()

class MagpieTests(unittest.TestCase):
    def test_exact_normalized(self): self.assertEqual(resolve(RAW, ' SOURCE   Coverage ')['status'], 'ROUTED')
    def test_ambiguous_exact(self): self.assertEqual(resolve(RAW,'scout')['status'],'AMBIGUOUS')
    def test_exact_partial_stays_unknown(self): self.assertEqual(resolve(RAW,'source')['status'],'UNKNOWN')
    def test_suggest_partial(self): self.assertEqual(discover(RAW,'source')['matches'][0]['id'],'context review')
    def test_suggestions_never_route(self): self.assertEqual(discover(RAW,'scout')['status'],'SUGGESTIONS')
    def test_unknown(self): self.assertEqual(discover(RAW,'something nonexistent')['status'],'NO_SUGGESTIONS')
    def test_terms_across_fields(self): self.assertEqual(discover(RAW,'scout context')['matches'][0]['id'],'context review')
    def test_bad_other_record_fails_closed(self):
        d=json.loads(RAW);d['records'][1]['source']='../escape'
        for f in (resolve,discover):
            with self.assertRaises(ValueError): f(json.dumps(d),'general')
    def test_duplicate_key(self):
        with self.assertRaises(ValueError): discover(RAW.replace(b'"schema": 1',b'"schema": 1,"schema": 1'),'scout')
    def test_oversized(self):
        with self.assertRaises(ValueError): discover(b' '*(MAX_BYTES+1),'scout')
    def test_invisible(self):
        with self.assertRaises(ValueError): discover(RAW,'scout\u200b')
    def test_audit_missing_and_present(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);p=root/json.loads(RAW)['records'][0]['source'];p.parent.mkdir(parents=True);p.write_text('not read')
            out=audit_links(RAW,root);states={r['id']:r['pointer_status'] for r in out['matches']}
            self.assertEqual(states,{'context review':'MISSING','general inquiries':'MISSING','scout evidence':'PRESENT'})
            self.assertNotIn('not read',json.dumps(out));self.assertEqual(p.read_text(),'not read')
    def test_audit_symlink_parent(self):
        with tempfile.TemporaryDirectory() as tmp, tempfile.TemporaryDirectory() as outside:
            root=Path(tmp);(root/'tools').symlink_to(outside,target_is_directory=True)
            out=audit_links(RAW,root);self.assertEqual(sum(r['pointer_status']=='SYMLINK_HOLD' for r in out['matches']),2)
    def test_audit_symlink_final(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);p=root/json.loads(RAW)['records'][0]['source'];p.parent.mkdir(parents=True);p.symlink_to(root/'missing')
            self.assertEqual(next(r for r in audit_links(RAW,root)['matches'] if r['id']=='scout evidence')['pointer_status'],'SYMLINK_HOLD')
    def test_audit_dir_not_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);p=root/json.loads(RAW)['records'][0]['source'];p.mkdir(parents=True)
            self.assertEqual(next(r for r in audit_links(RAW,root)['matches'] if r['id']=='scout evidence')['pointer_status'],'TYPE_HOLD')
    def test_audit_does_not_relink(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp);before=RAW;self.assertEqual(audit_links(RAW,root)['status'],'AUDITED');self.assertEqual(RAW,before);self.assertEqual(list(root.iterdir()),[])
    def test_audit_no_nonexistent_root(self):
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaises(FileNotFoundError): audit_links(RAW,Path(tmp)/'missing')
    def test_bad_state_holds_audit(self):
        d=json.loads(RAW);d['records'][0]['state']='approved'
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaises(ValueError): audit_links(json.dumps(d),tmp)

if __name__=='__main__': unittest.main()
