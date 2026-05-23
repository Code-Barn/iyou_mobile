#[tauri::command]
fn sign_auth_challenge(challenge_string: String) -> Result<String, String> {
    let mock_vp = serde_json::json!({
        "@context": ["https://www.w3.org/2018/credentials/v1"],
        "type": ["VerifiablePresentation"],
        "holder": "did:web:iyou.id:users:alice",
        "challenge": challenge_string,
        "proof": {
            "type": "Ed25519Signature2018",
            "verificationMethod": "did:web:iyou.id:users:alice#key-1",
            "signatureValue": "STUB_SIGNATURE_PHASE1",
            "created": "2025-01-01T00:00:00Z",
            "challenge": challenge_string
        }
    });
    Ok(serde_json::to_string(&mock_vp).map_err(|e| e.to_string())?)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let builder = tauri::Builder::default()
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_secure_storage::init());

    #[cfg(desktop)]
    let builder = builder.plugin(tauri_plugin_single_instance::init(|_app, _args, _cwd| {}));

    #[cfg(mobile)]
    let builder = builder.plugin(tauri_plugin_barcode_scanner::init());

    builder
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![sign_auth_challenge])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
